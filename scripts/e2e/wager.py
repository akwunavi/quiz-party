"""python -B scripts/e2e/wager.py <build> <screens>"""
import json,sys,shutil,uuid
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
from local_game import local_game

def check(origin,pin,api,browser,out):
    topics=['Кино','Путешествия','Космос','Кулинария','Рок-хиты','Изобретения','За кулисами','Города','Литература','Мир животных']
    qs=[dict(id='q'+str(i),position=i,question_text='Какое животное изображено на логотипе Всемирного фонда дикой природы?',service=dict(topic=t),hidden=False,media={},answer=dict(mode='free_text',correct='Панда',display='Панда')) for i,t in enumerate(topics)]
    r=dict(id='r',mechanic='wager',title_lines=['Последняя тема'],rules=['Правила'],timer_seconds=30,settings=dict(show_scoreboard_after=True,wagerAnswerSec=83),answers_reveal='after_round',questions=qs)
    qs[-1]['media'] = dict(voice='wager-voice.mp3',question=['wager-movie.mp4'])
    api('pack/p',dict(id='p',name='Проба',theme='theatre',rounds=[dict(r,id='prev',mechanic='standard',questions=[]),r],settings=dict(play_mode='phones')))
    api('session',dict(game_id='test',pack_id='p',phase='question',round_number=1,question_index=0),'PATCH')
    ticket=str(uuid.uuid4())
    team=api('topic',dict(op='register',game='test',team=str(uuid.uuid4()),name='Три сосны',ticket=ticket,color='#987777'))
    api('answers',[dict(team_id=team['id'],game_id='test',round_number=0,question_ref='q-adjust-0',answer_text='',stake=12.55)])
    others=[]
    for i,name in enumerate(['Кот Шрёдингера','Чёрный квадрат','Сумерки разума','Маяк']):
        key=str(uuid.uuid4())
        other=api('topic',dict(op='register',game='test',team=str(uuid.uuid4()),name=name,ticket=key,color='#987777'))
        others.append((other['id'],key))
        api('answers',[dict(team_id=other['id'],game_id='test',round_number=0,question_ref='q-adjust-0',answer_text='',stake=10 if i!=2 else 0)])
    def personal(i,op,**kw):
        d=api('session')['melody']['wagers']['1']
        return api('topic',dict(op=op,game='test',round=1,rev=d['rev'],team=others[i][0],ticket=others[i][1],**kw))
    errors=[]
    def page(role):
        p=browser.new_page(viewport=dict(width=393,height=852) if role else dict(width=1280,height=720),service_workers='block')
        p.set_default_timeout(45000)
        p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin+'/') else r.abort())
        p.on('pageerror',lambda e:errors.append(str(e)))
        if role=='player':
            p.add_init_script(f"""localStorage.setItem('qp-team',JSON.stringify({json.dumps(team)}));localStorage.setItem('qp-ticket-test-{team['id']}','{ticket}')""")
        else:p.add_init_script(f"localStorage.setItem('qp-local-pin','{pin}')")
        if not role:
            # No external files. Hold the narration until a team has answered during it.
            p.add_init_script("""(() => {
              const media = HTMLMediaElement.prototype
              const play = media.play
              const paused = Object.getOwnPropertyDescriptor(media, 'paused')
              Object.defineProperty(media, 'paused', {configurable:true, get(){
                return this === window.reading ? false : paused.get.call(this)
              }})
              media.play = function(){
                if(this instanceof HTMLAudioElement && (this.src.includes('wager-voice.mp3') || this.src.startsWith('blob:'))){
                  window.reading=this
                  return Promise.resolve()
                }
                if(this instanceof HTMLVideoElement && (this.src.includes('wager-movie.mp4') || this.src.startsWith('blob:'))){
                  window.movieStarts=(window.movieStarts || 0)+1
                  return Promise.resolve()
                }
                return play.call(this)
              }
            })()""")
            p.route('**/*wager-voice.mp3*',lambda route:route.fulfill(status=200,content_type='audio/wav',body=voice))
        p.goto(origin+'/quiz-party/#/'+role,wait_until='commit')
        return p
    # The audio element still loads its source even with a controlled play().
    import io, wave
    buf=io.BytesIO()
    with wave.open(buf,'wb') as audio:
        audio.setparams((1,1,8000,0,'NONE',''))
        audio.writeframes(bytes([128])*800)
    voice=buf.getvalue()
    a,h,p=page('admin'),page(''),page('player')
    a.on('dialog',lambda dialog:dialog.accept())
    def delivered(value,label='Ответ'):
        row=p.locator('[data-wager-phase] .pl-card-body')
        expect(row.get_by_label(label,exact=True)).to_have_value(value,timeout=10000)
        expect(row.get_by_role('status',name='Доставлено',exact=True)).to_be_visible(timeout=10000)
        expect(row.locator('.pl-row-bottom .qp-checks[data-state="saved"] svg path')).to_have_count(2)
        expect(row).not_to_contain_text(value)
        expect(p.locator('.pl-header')).to_have_count(1)
    def tap(name):
        print(name,flush=True)
        a.get_by_role('button',name=name,exact=True).first.click()
    try:
        tap('Определить очередь')
        h.wait_for_selector('.wg-board')
        expect(h.locator('.wg-turn')).to_contain_text('1 из 9',timeout=20000)
        h.wait_for_timeout(800)
        h.screenshot(path=out/'topics.png')
        for i in range(9):
            b=a.locator('.wg-grid button').nth(i)
            b.click()
            expect(a.locator('.wg-grid button:disabled')).to_have_count(i+1 if i<8 else 10,timeout=14000)
        h.wait_for_selector('.winner')
        expect(h.locator('.wg-sign.gone')).to_have_count(9)
        assert h.locator('.winner').evaluate("e => e.offsetLeft > e.offsetParent.clientWidth / 2")
        h.wait_for_timeout(1750)
        h.screenshot(path=out/'survivor.png')
        tap('Открыть ставки')
        p.get_by_label('Ставка').fill('4,2')
        p.get_by_text('Поставить',exact=True).click()
        delivered('4,2','Ставка')
        personal(0,'bid',value=32)
        personal(1,'bid',value=57)
        assert personal(2,'mine')['bid']==0
        personal(3,'bid',value=24)
        tap('Закрыть ставки')
        h.wait_for_function('!!window.reading')
        assert api('session')['melody']['wagers']['1']['phase']=='read'
        assert not h.evaluate('window.movieStarts || 0')
        p.get_by_label('Ответ',exact=True).fill('Панд')
        expect(p.locator('body')).not_to_contain_text(qs[0]['question_text'])
        p.get_by_text('Отправить',exact=True).click()
        delivered('Панд')
        assert not h.evaluate('window.movieStarts || 0')
        h.evaluate("window.reading.dispatchEvent(new Event('ended'))")
        h.wait_for_function('window.movieStarts === 1')
        expect(p.locator('[data-wager-phase="answer"]')).to_be_visible(timeout=15000)
        wager=api('session')['melody']['wagers']['1']
        assert wager['phase']=='answer' and wager['answerSec']==83
        delivered('Панд')
        p.get_by_label('Ответ',exact=True).fill('Панда')
        expect(p.locator('.qp-checks[data-state="saved"]')).to_have_count(0)
        p.get_by_text('Изменить ответ',exact=True).click()
        delivered('Панда')
        personal(0,'answer',text='Медведь')
        personal(2,'answer',text='Панда')
        personal(3,'answer',text='Панда')
        h.wait_for_selector('.th-watch')
        h.screenshot(path=out/'question.png')
        bag=api('session')['melody']
        bag['wagers']['1']['deadline']=1
        api('session',dict(melody=bag),'PATCH')
        tap('Завершить приём')
        tap('Сохранить ответы')
        tap('Показать разбор')
        tap('← НАЗАД')
        expect(a.get_by_role('button',name='Показать разбор',exact=True)).to_be_visible(timeout=15000)
        expect(p.locator('[data-wager-phase="closed"]')).to_be_visible(timeout=15000)
        expect(p.locator('.pl-card')).to_have_count(0)
        assert api('session')['phase']=='question' and api('session')['melody']['wagers']['1']['phase']=='closed'
        tap('Показать разбор')
        expect(h.locator('body')).to_contain_text('Панда',timeout=20000)
        h.wait_for_timeout(2500)
        for width in [1280,1920]:
            h.set_viewport_size(dict(width=width,height=width*9//16))
            h.wait_for_timeout(600)
            h.screenshot(path=out/f'review{width}.png')
        assert not any(x['question_ref'].startswith('q-paper-wager') for x in api('answers'))
        tap('К ТАБЛО →')
        h.wait_for_selector('.th-fin-total')
        assert not any(x['question_ref'].startswith('q-paper-wager') for x in api('answers'))
        api('session',dict(phase='finale'),'PATCH')
        assert sorted(x['stake'] for x in api('answers') if x['question_ref']=='q-paper-wager-1')==[-5.7,-3.2,0,2.4,4.2]
        assert not errors,errors
        print('OK')
    finally:
        print(errors)
        for page in [a,h,p]:print(page.locator('body').inner_text()[:320])

if __name__=='__main__':
    dest=Path(sys.argv[2])
    dest.mkdir(exist_ok=True,parents=True)
    with local_game(sys.argv[1]) as game,sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
        check(*game,browser,dest)
        browser.close()
