import { supabase } from '../supabase'
import { uuid } from '../uuid'
import type { Team } from '../../types/quiz'

const key = (game: string, team: string) => 'qp-ticket-' + game + '-' + team

export function device(game: string, team: string) {
  const k = localStorage.getItem(key(game, team))
  if (!k) throw Object.assign(new Error('Нет подтверждения устройства'), { code: 'QT403' })
  return { g: game, t: team, k }
}

export async function pingTeam(game: string, team: string) {
  const { error } = await supabase.rpc('team_presence', device(game, team))
  if (error) throw error
}

export async function issueTransfer(game: string, team: string): Promise<string> {
  const { data, error } = await supabase.rpc('issue_transfer', { g: game, t: team })
  if (error || typeof data !== 'string') throw Error('Код доступен создателю комнаты или владельцу')
  return data
}

export async function claimTransfer(game: string, code: string): Promise<Team> {
  // Сохраняем новый ключ до отправки. Повтор с ним безопасен при потере ответа.
  const pending = 'qp-transfer-' + game
  const previous = localStorage.getItem(pending)
  const k = previous?.startsWith(code + ':') ? previous.slice(code.length + 1) : uuid()
  localStorage.setItem(pending, code + ':' + k)
  const { data, error } = await supabase.rpc('claim_transfer', { g: game, code, k })
  if (error || !data?.id || data.game_id !== game) throw Error('Проверьте код и связь или попросите новый код')
  localStorage.setItem(key(game, data.id), k)
  localStorage.removeItem(pending)
  return data as Team
}
