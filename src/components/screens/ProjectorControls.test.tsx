import { expect, it } from 'vitest'
import { renderToStaticMarkup as render } from 'react-dom/server'
import { HostActions, QuestionNumber } from './ProjectorControls'

it('вопрос начинается с единицы, разминка сохраняет нулевой раунд', () => {
  expect(render(<QuestionNumber round="0" index={0} total={12} />))
    .toBe('<span class="qnum">Р0 · ВОПРОС <b>1</b> / 12</span>')
})
it('разбор не повторяет номер раунда', () => {
  expect(render(<QuestionNumber index={11} total={12} />))
    .toBe('<span class="qnum">ВОПРОС <b>12</b> / 12</span>')
})
it.each([' · ГОНКА', ' · ФАЗА 3'])('сохраняет уточнение %s после счётчика', suffix => {
  expect(render(<QuestionNumber round="2" index={3} total={7}>{suffix}</QuestionNumber>))
    .toBe(`<span class="qnum">Р2 · ВОПРОС <b>4</b> / 7${suffix}</span>`)
})
it('кнопки остаются прямыми потомками панели в прежнем порядке', () => {
  expect(render(<HostActions><button>Назад</button><button>Дальше</button></HostActions>))
    .toBe('<div class="host-actions"><button>Назад</button><button>Дальше</button></div>')
})
it('сохраняет класс блокировки только для предпросмотра', () => {
  expect(render(<HostActions frozen>Проверка</HostActions>)).toContain('class="host-actions pv-actions-frozen"')
  expect(render(<HostActions frozen={false}>Игра</HostActions>)).toContain('class="host-actions"')
})
it.each(['ml2-actions', 'jp2-actions'] as const)('сохраняет размещение панели %s', className => {
  expect(render(<HostActions className={className}>Игра</HostActions>)).toContain(`class="host-actions ${className}"`)
})
