import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { TeamName } from '../TeamName'
import { TeamMark } from '../TeamMark'

const team = { name: 'Фантастические приключения <А> & Б', color: '#1290af', icon: '🏆' }

it.each(['🏆', 'AB', null, ''])('прямая разметка имени и значка %s сохранена', icon => {
  const before = renderToStaticMarkup(
    <em>{icon && <TeamMark icon={icon} color={team.color} className="pl-team-icon" />}{team.name}</em>,
  )
  expect(renderToStaticMarkup(
    <em><TeamName team={{ ...team, icon }} markClass="pl-team-icon" /></em>,
  )).toBe(before)
})

it('в шапке игрока подгонка применяется к тексту отдельно от жетона', () => {
  const html = renderToStaticMarkup(<TeamName team={team} markClass="pl-team-icon" nameClass="pl-hname-t" />)
  expect(html).toContain('aria-hidden="true"')
  expect(html).toContain('1f3c6.svg')
  expect(html).toContain('</span><span class="pl-hname-t">Фантастические приключения &lt;А&gt; &amp; Б</span>')
})

it('пульт различает отсутствующую команду и пустое имя', () => {
  expect(renderToStaticMarkup(<TeamName team={undefined} />)).toBe('—')
  expect(renderToStaticMarkup(<TeamName team={{ ...team, name: '', icon: null }} />)).toBe('')
})
