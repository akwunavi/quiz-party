import { InfoSlideView } from '../../components/InfoSlideView'
import { HostActions } from '../../components/screens/ProjectorControls'
import { isForestTheme } from '../../forest/config'
import { useImageSizes } from '../../forest/stage1/gameHooks'
import { ForestRules } from '../../forest/stage5/game5'
import { rulesViewFrom } from '../../forest/stage5/views'
import { useTeams } from '../../hooks/useTeams'
import { packStats } from '../../lib/duration'
import { showSlide } from '../../lib/gameActions'
import type { infoNavigation } from '../../lib/infoNavigation'
import { mediaUrl } from '../../lib/media'
import { quietStale } from '../../lib/navGuard'
import type { LoadedPack } from '../../lib/roundMeta'
import { Rules } from '../../theatre/Common'

type Navigation = ReturnType<typeof infoNavigation>

export function InfoScreen({ pack, navigation }: { pack: LoadedPack; navigation: Navigation }) {
  const { slide, from } = navigation
  // Внешний вид живёт в общем компоненте: им же рисуется превью в
  // редакторе, поэтому «на экране» и «в редакторе» совпадают всегда.
  const rounds = pack.rounds.filter(r => !r.off_scoreboard).map(r => ({
    id: r.id,
    name: (r.title_lines ?? []).join(' ') || '—',
    count: r.questions.filter(q => !q.hidden).length,
  }))
  // Слайд показывается после лобби — команды к этому моменту уже
  // зарегистрированы, реальное число известно (в отличие от редактора,
  // где игры ещё нет и packStats получает teamCount === undefined).
  const teams = useTeams(from.game_id ?? null)
  const stats = packStats(pack, teams.length)
  // «Волшебный лес»: размер единственной картинки слайда — для рамы из ветвей (хук до любого return)
  const forest = isForestTheme(pack.theme)
  const imgUrls = forest && (slide.images ?? []).length === 1 ? [mediaUrl(slide.images[0])] : []
  const imgSize = useImageSizes(imgUrls)
  const nav = (
    <HostActions>
      <InfoNav navigation={navigation} />
    </HostActions>
  )
  if(pack.theme==='theatre')return <><Rules slide={slide} rounds={rounds} stats={stats} mediaUrl={mediaUrl}/>{nav}</>
  if (forest) {
    // «Лоза правил» этапа 5; сочетания, которых нет в лаборатории (картинка + раунды/статистика, несколько картинок),
    // остаются прежним экраном — ничего из слайда не теряется
    const view = rulesViewFrom({ slide, rounds, stats, image: imgUrls.length ? { src: imgUrls[0], ...imgSize.sizes[0] } : null })
    if (view) return <>{imgUrls.length && !imgSize.ready ? null : <ForestRules view={view} />}{nav}</>
  }
  return (
    <>
      <InfoSlideView slide={slide} rounds={rounds} stats={stats} mediaUrl={mediaUrl} />
      {nav}
    </>
  )
}

function InfoNav({ navigation }: { navigation: Navigation }) {
  const { slides, index, from, next } = navigation
  const move = (i: number) => void showSlide(i, from).catch(quietStale)
  return <>
    {index > 0 && <button className="ghost" onClick={() => move(index - 1)}>← Назад</button>}
    {index + 1 < slides.length && <button className="ghost" onClick={() => move(index + 1)}>Дальше →</button>}
    <button onClick={() => void next.run().catch(quietStale)}>{next.button}</button>
  </>
}
