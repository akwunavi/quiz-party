/* global document, window, XMLHttpRequest, TextDecoder, URL */
'use strict'

// Only on the host's phone. The lobby is replaced by polling, even during a transfer.
;(function () {
  const size = n => {
    const unit = n >= 1073741824 ? 3 : n >= 1048576 ? 2 : n >= 1024 ? 1 : 0
    return Number((n / 1024 ** unit).toFixed(2)).toLocaleString('ru') + ' ' + ['Б', 'КБ', 'МБ', 'ГБ'][unit]
  }

  async function unpack(file) {
    // Read only the bounded header. Media are sent directly from slices of the original file.
    try {
      const length = new DataView(await file.slice(0, 4).arrayBuffer()).getUint32(0, true)
      let offset = length + 4
      if (!length || length > 1048576 || offset > file.size) throw new Error()
      const bytes = await file.slice(4, offset).arrayBuffer()
      const manifest = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes))
      if (![1, 2].includes(manifest.format) || (manifest.format === 1 && length > 65536) ||
          !Array.isArray(manifest.files) || manifest.files.length > 1000) throw new Error()
      const parts = new Map()
      for (const entry of manifest.files) {
        const { hash, bytes } = entry
        if (!/^[a-f0-9]{64}$/.test(hash) || parts.has(hash) ||
            !Number.isSafeInteger(bytes) || bytes < 1 || offset + bytes > file.size) throw new Error()
        parts.set(hash, file.slice(offset, offset + bytes))
        offset += bytes
      }
      if (offset !== file.size) throw new Error()
      return { manifest, parts }
    } catch {
      throw new Error('Проверь файл. Нужен целый пакет .qptv.')
    }
  }

  function add(parent, tag, text, id) {
    const node = document.createElement(tag)
    node.textContent = text
    if (id) node.id = 'shelf-' + id
    parent.appendChild(node)
    return node
  }

  function button(parent, label, action, id, secondary = false) {
    const b = add(parent, 'button', label, id)
    b.type = 'button'
    if (secondary) b.className = 'secondary'
    b.onclick = action
    return b
  }

  window.openShelf = (key, rev, refresh) => {
    if (document.getElementById('shelf')) return
    const panel = add(document.body, 'dialog', '')
    panel.id = 'shelf'
    panel.setAttribute('aria-labelledby', 'shelf-title')
    const wrap = add(panel, 'div', '')
    const bar = add(wrap, 'div', '')
    bar.className = 'strip'
    add(bar, 'h2', 'Пакеты', 'title')
    const close = button(bar, 'Закрыть', dismiss, 'close', true)
    const status = add(wrap, 'div', '', 'status')
    status.setAttribute('role', 'status')
    const body = add(wrap, 'div', '')
    let ticket, transfer, list, busy = false, stopped = false
    document.documentElement.classList.add('shelf-open')
    if (panel.showModal) panel.showModal()
    else panel.setAttribute('open', '')
    panel.oncancel = e => { e.preventDefault(); dismiss() }

    function finish() {
      if (!panel.isConnected) return
      if (panel.close) panel.close()
      panel.remove()
      document.documentElement.classList.remove('shelf-open')
      const previous = document.getElementById('library')
      if (previous) previous.focus()
      refresh()
    }

    function dismiss() {
      if (close.disabled) return
      if (transfer) transfer.abort()
      // Closing after a network error leaves a resumable download on TV.
      // «Отменить» explicitly discards it.
      if (ticket) cancel(!transfer).catch(() => {})
      finish()
    }

    function post(action, params = {}, blob, progress) {
      return new Promise((resolve, reject) => {
        const req = new XMLHttpRequest()
        req.open('POST', blob ? '/file/' + params.hash : '/library')
        req.responseType = 'json'
        req.timeout = action === 'list' || action === 'online' ? 30000 : 310000
        req.setRequestHeader('X-Quiz', key)
        req.setRequestHeader('Content-Type', blob ? 'application/octet-stream' : 'application/json')
        if (blob) {
          req.setRequestHeader('X-Plan', params.ticket)
          req.upload.onprogress = e => progress(e.loaded)
        }
        if (action === 'fetch' || blob) transfer = req
        req.onerror = req.ontimeout = () => reject(new Error('Нет ответа от ТВ. Проверь связь.'))
        req.onabort = () => reject(new Error('Загрузка отменена'))
        req.onload = () => {
          if (req.status >= 200 && req.status < 300 && req.response) resolve(req.response)
          else reject(new Error((req.response && req.response.error) || 'ТВ не принял запрос'))
        }
        req.send(blob || JSON.stringify({ action, rev, ...params }))
      })
    }

    function cancel(preserve = false) {
      const old = ticket
      ticket = null
      return post('cancel', { ticket: old, preserve })
    }

    function view(message) {
      status.textContent = message
      status.className = ''
      body.textContent = ''
      panel.scrollTop = 0
    }

    async function run(message, task, lock = false, retry) {
      if (busy || !panel.isConnected) return
      busy = true
      close.disabled = lock
      view(message)
      try {
        await task()
      } catch (error) {
        if (!panel.isConnected) return
        if (stopped) {
          close.disabled = true
          try {
            await cancel()
            await showList('Загрузка отменена')
            return
          } catch (failure) {
            view(failure.message)
          }
        } else view(error.message)
        status.className = 'error'
        if (retry && ticket) button(body, 'Повторить', retry, 'retry')
        button(body, ticket ? 'Отменить' : 'К пакетам', back, 'cancel', true)
      } finally {
        transfer = null
        stopped = busy = close.disabled = false
      }
    }

    function back() {
      run('Обновляем список…', async () => {
        if (ticket) await cancel()
        await showList()
      })
    }

    function selected(id) {
      return !list.online && list.selected === id
    }

    function local(item) {
      const { id, revision, title } = item
      const card = add(body, 'section', '')
      const chosen = selected(id)
      if (chosen) add(card, 'small', '✓ Выбран')
      add(card, 'h3', title)
      add(card, 'p', 'Вопросов · ' + item.count + ' · ' + (id === 'demo' ? 'Встроенный' : size(item.bytes)))
      if (id !== 'demo') {
        add(card, 'p', id + ' · редакция ' + revision)
        if (item.complete === false) add(card, 'p', 'Не все файлы на месте. Загрузите пакет повторно.')
        else add(card,'small','Готов офлайн')
      }
      if (chosen && id === 'demo') return
      const row = add(card, 'div', '')
      row.className = 'actions'
      if (id !== 'demo') {
        button(row, 'Проверить файлы', () => run('Проверяем файлы на ТВ…', async () => {
          const checked = await post('verify', { id, revision })
          await showList('Проверено файлов · ' + checked.files + ' · «' + title + '»', id)
        }, true), '', true).dataset.verify = id
      }
      if (chosen) return
      button(row, 'Выбрать', () => run('Выбираем пакет…', async () => {
        await post('select', { id, revision })
        finish()
      }, true), '', true).dataset.select = id
      if (id === 'demo') return
      const remove = button(row, 'Удалить', () => {
        if (!window.confirm('Удалить «' + title + '» (' + id + ') с ТВ? Медиа только этого пакета · ' + size(item.reclaim) +
          '. Для возврата понадобится исходный файл или ссылка.')) return
        run('Удаляем пакет…', async () => {
          await post('remove', { id, revision })
          await showList('Пакет удалён')
        }, true)
      }, '', true)
      remove.dataset.remove = id
    }

    function backToShelf(){
      button(body,'К пакетам',back,'back',true)
    }

    let linkCode = ''
    function connect() {
      run('Запрашиваем код…',async()=>{
        const {code}=await post('link')
        view('')
        const card=add(body,'section','')
        add(card,'h3','Подключение библиотеки')
        add(card,'p','В редакторе открой «Настройки» → «Выгрузка» → «Пакет для ТВ». Введи код в течение 5 минут.')
        linkCode = code
        add(card,'strong',code,'code')
        add(card,'p','Доступ получит этот телевизор. На чужом ТВ после игры отключи библиотеку и удали скачанные пакеты.')
        button(card,'Проверить подключение',catalog,'confirm')
        backToShelf()
      })
    }

    function catalog(){
      run('Открываем библиотеку…',async()=>{
        let data
        try {data=await post('catalog')}
        catch(err) {
          view(err.message)
          if(!list.linked){
            if(linkCode)add(body,'strong',linkCode,'code')
            button(body,'Проверить подключение',catalog,'confirm')
            button(body,'Проверить срок кода',connect,'link',true)
          }
          backToShelf()
          return
        }
        list.linked=true
        view('')
        add(body,'h3','Мои квизы')
        add(body,'p','Свободно на ТВ '+size(list.free)+' · резерв '+size(list.reserve))
        if(!data.items.length)add(body,'p','Опубликуй квиз из редактора. Он появится здесь.')
        for(const item of data.items){
          const card=add(body,'section','')
          const old=list.items.find(i=>i.id===item.id)
          const ready=old && old.complete && old.revision===item.revision
          const next=old && old.revision<item.revision
          add(card,'small',next?'Есть обновление':ready?'Сверить копию на ТВ':old?'Проверь файлы на ТВ':'В облаке')
          add(card,'h3',item.title)
          add(card,'p','Редакция '+item.revision+' · '+size(item.bytes))
          if(item.minVersion>6){
            add(card,'p','Сначала обнови приложение на ТВ.')
            continue
          }
          button(card,next?'Посмотреть обновление':'Открыть',()=>prepare({published:{
            library:data.library,id:item.id,revision:item.revision
          }}),'',!!ready).dataset.published=item.id
        }
        backToShelf()
      })
    }

    function history(offset=0){
      run('Сверяем итоги…',async()=>{
        const result=await post('receipts',{offset})
        view('Завершённых игр · '+result.count+' · '+size(result.bytes))
        for(const record of result.items){
          const card=add(body,'section','')
          add(card,'small',record.foreign?'Из другой библиотеки':record.sent?'✓ Отправлено':'На телевизоре')
          add(card,'h3',record.title)
          add(card,'p',new Date(record.ended).toLocaleString('ru-RU'))
          if(!record.sent && !record.foreign)button(card,'Отправить итоги',()=>{
            if(!window.confirm('Передать владельцу библиотеки …'+result.library.slice(-8)+' итоги «'+record.title+'»? В них есть названия команд, баллы и оценки.'))return
            run('Передаём итоги…',async()=>{
              await post('sendReceipt',{id:record.id,library:result.library})
              await showList('Итоги отправлены. Копия осталась на ТВ.')
            },true)
          },'',true).dataset.send=record.id
        }
        if(offset>0)button(body,'Новее',()=>history(Math.max(0,offset-10)),'',true)
        if(result.count>offset+10)button(body,'Раньше',()=>history(offset+10),'',true)
        backToShelf()
      })
    }

    async function showList(message = '', recent) {
      list = await post('list')
      if (!panel.isConnected) return
      view(message)
      add(body, 'p', 'Свободно на ТВ ' + size(list.free) + ' · резерв ' + size(list.reserve))
      if (list.damaged) add(body, 'p', 'Часть пакетов повреждена. Очистка общих файлов приостановлена.')
      if (list.temporary) {
        const tmp = list.temporary
        const card = add(body, 'section', '')
        add(card, 'p', 'Не завершена загрузка «' + tmp.title + '» · ' + size(tmp.bytes))
        add(card, 'small', 'Чтобы продолжить, выбери тот же файл или ссылку.')
        button(card, 'Очистить загрузку', () => {
          if (!window.confirm('Очистить незавершённую загрузку «' + tmp.title +
              '»? Установленные пакеты и результаты сохранятся.')) return
          run('Очищаем загрузку…', async () => {
            await post('clearTransfer', { token: tmp.token })
            await showList('Загрузка очищена')
          }, true)
        }, 'clear-transfer', true)
      }
      if (list.online) {
        const card = add(body, 'section', '')
        add(card, 'small', '✓ Выбран · онлайн')
        add(card, 'h3', list.title)
      }
      const cloud=add(body,'section','')
      if(list.linked){
        button(cloud,'Мои квизы',catalog,'catalog')
        button(cloud,'Передать результаты',()=>history(),'history',true)
        button(cloud,'Отключить библиотеку',()=>{
          if(!window.confirm('Отключить библиотеку? Установленные квизы и история останутся на этом ТВ.'))return
          run('Отключаем…',async()=>{
            const result=await post('disconnect')
            await showList(result.revoked?'Библиотека отключена':'На ТВ доступ отключён. Отзови его также в редакторе.')
          },true)
        },'disconnect',true)
      }else button(cloud,'Подключить библиотеку',connect,'link')
      const form = add(body, 'form', '')
      const url = add(form, 'input', '', 'url')
      url.type = 'url'
      url.required = true
      url.autocomplete = 'off'
      url.placeholder = 'https://…/manifest.json'
      url.setAttribute('aria-label', 'Ссылка на пакет')
      add(form, 'p', 'Ссылки только для открытых демо. Для закрытой игры выбери файл с телефона.')
      const submit = add(form, 'button', 'Открыть по ссылке', 'plan')
      submit.type = 'submit'
      form.onsubmit = e => {
        e.preventDefault()
        const link = url.value.trim()
        let valid
        try {
          const u = new URL(link)
          valid = (u.protocol === 'https:' || u.protocol === 'http:') && !u.username && !u.password
        } catch { valid = false }
        if (valid) prepare({ url: link })
        else {
          status.textContent = 'Нужна HTTPS-ссылка на пакет без логина и пароля.'
          status.className = 'error'
          url.focus()
        }
      }
      const file = add(form, 'input', '', 'file')
      // A custom extension in accept can grey out otherwise valid files on iOS.
      file.type = 'file'
      file.hidden = true
      file.onchange = () => {
        if (file.files[0]) prepare({ file: file.files[0] })
      }
      button(form, 'С телефона · .qptv', () => file.click(), '', true)
      add(body, 'h3', 'На телевизоре')
      const first = list.items.find(i => recent ? i.id === recent : selected(i.id))
      if (first) local(first)
      list.items.forEach(item => { if (item !== first) local(item) })
    }

    function prepare(source) {
      run('Проверяем пакет…', async () => {
        const { manifest, parts } = source.file ? await unpack(source.file) : {}
        if (!panel.isConnected) return
        const plan = await post('plan', manifest ? { manifest } : source.published ? {published:source.published} : { url: source.url })
        ticket = plan.ticket
        if (!panel.isConnected) return cancel()
        view('')
        add(body, 'h3', plan.title)
        const existing = list.items.find(i => i.id === plan.id)
        if (!parts) {
          const online = add(body, 'section', '')
          add(online, 'p', 'Медиа загружаются по ходу игры. Телевизору нужен интернет.')
          button(online, 'Играть онлайн', () => run('Подключаем пакет…', async () => {
            await post('online', { ticket })
            ticket = null
            finish()
          }, true), 'online')
        }
        const local = add(body, 'section', '')
        if (source.published && !plan.blocked && existing && existing.complete &&
            existing.revision === plan.revision && !selected(plan.id)) {
          button(local, 'Выбрать на ТВ', () => run('Открываем…', async () => {
            await post('select', { id: plan.id, revision: plan.revision, ticket })
            ticket = null
            finish()
          }, true), 'choose')
        }
        const allowed = plan.id !== 'demo' && !selected(plan.id)
        if (plan.blocked) {
          add(local, 'p', plan.blocked)
        } else if (!allowed) {
          add(local, 'p', plan.id === 'demo' ? 'Встроенный пакет нельзя заменить.' :
            'Для обновления сначала выбери другой пакет.')
        } else {
          if (existing) add(local, 'p', 'Редакция ' + existing.revision + (existing.revision === plan.revision ? ' уже на ТВ' : ' → ' + plan.revision))
          if (plan.reused || plan.resume) add(local, 'p', 'Уже на ТВ ' + size((plan.reused || 0) + (plan.resume || 0)))
          add(local, 'p', (parts ? 'Передать на ТВ ' : 'Скачать на ТВ ') + size(plan.download) +
            ' · свободно ' + size(plan.free))
          add(local, 'p', 'На время установки нужно ' + size(plan.required - plan.reserve) + ' сверх резерва.')
          if (!parts && plan.ready) add(local, 'p', 'После загрузки можно играть без интернета.')
          if (!plan.ready) add(local, 'p', 'Освободи ещё ' + size(Math.max(0, plan.required - plan.free)) +
            '. Резерв ТВ ' + size(plan.reserve) + '.')
          button(local, parts ? 'Сохранить на ТВ' : 'Скачать заранее', () => {
            const tmp = list.temporary
            if (tmp && (tmp.id !== plan.id || tmp.revision !== plan.revision) &&
                !window.confirm('Новая загрузка заменит незавершённую «' + tmp.title + '». Продолжить?')) return
            if (existing && !window.confirm('Заменить пакет «' + existing.title + '» на ТВ?')) return
            install(source, parts, plan)
          }, 'download', !parts).disabled = !plan.ready
        }
        button(body, 'Отменить', back, 'cancel', true)
      }, false, () => prepare(source))
    }

    function install(source, parts, plan) {
      run('Загружаем…', async () => {
        if (!parts) {
          const checked = await post('prepare', { ticket })
          if (!panel.isConnected) return
          if (!checked.ready) throw new Error('Для загрузки не хватает ' + size(checked.required - checked.free))
          if (checked.download > plan.download &&
              !window.confirm('После сверки нужно скачать ' + size(checked.download) + '. Продолжить?')) {
            await cancel(true)
            return showList()
          }
          plan = { ...plan, ...checked }
        }
        const n = plan.missing.length
        const progress = add(body, 'progress', '', 'progress')
        progress.max = parts ? Math.max(1, plan.download) : Math.max(1, n)
        progress.value = 0
        progress.setAttribute('aria-label', 'Загрузка на ТВ')
        const stop = button(body, 'Отменить', () => {
          if (transfer) {
            stopped = true
            transfer.abort()
          }
        }, 'cancel', true)
        let uploaded = 0
        for (let i = 0; i < n; i++) {
          const hash = plan.missing[i]
          const file = parts && parts.get(hash)
          const offset = (plan.offsets && plan.offsets[hash]) || 0
          if (parts && (!file || !Number.isSafeInteger(offset) || offset < 0 || offset >= file.size))
            throw new Error('В пакете не хватает файла')
          const blob = file && file.slice(offset)
          status.textContent = 'Файл ' + (i + 1) + ' из ' + n
          await post('fetch', { ticket, hash }, blob, loaded => { progress.value = uploaded + loaded })
          transfer = null
          if (!panel.isConnected) return
          if (parts) uploaded += blob.size
          progress.value = parts ? uploaded : i + 1
        }
        stop.disabled = close.disabled = true
        view('Сохраняем на ТВ…')
        await post('commit', { ticket })
        ticket = null
        await showList('Пакет сохранён на ТВ', plan.id)
      }, false, () => prepare(source))
    }

    back()
  }
})()
