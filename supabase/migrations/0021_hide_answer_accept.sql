-- ═══════════════════════════════════════════════════════════════
-- QUIZ PARTY · Миграция 0021: прятать `answer.accept` («принимаем также») от телефонов
-- Запуск: Supabase Dashboard → SQL Editor → вставить целиком → Run
--
-- ПРОГНАТЬ ВРУЧНУЮ на единственной живой базе (ivan-quiz-party.ru). Модель к базе
-- сама НЕ применяет. Только DDL (одна функция); проверка — отдельным файлом
-- `0021_hide_answer_accept_verify.sql` ПОСЛЕ этого. Идемпотентна. Требует, чтобы
-- миграция 0018 уже стояла (функция `player_pack_questions` создаётся ею).
--
-- ЗАЧЕМ. «Дуэль мелодий» (10.125+) хранит варианты верного ответа («Майкл» ↔ «Michael»)
-- в `pack_questions.answer.accept` — по ним автопроверка судит ответ. Функция
-- `player_pack_questions` (0018) для телефонов вырезала `correct`/`display`/… из `answer`,
-- а `accept` оставляла: любой гость мог открыть консоль и увидеть список «принимаемых»
-- ответов — то есть сам верный ответ. Теперь `accept` вырезается тоже.
--
-- ЧТО БУДЕТ, ЕСЛИ НЕ ПРОГНАТЬ. Ничего не сломается: игра работает как раньше (телефон
-- `accept` не использует — это проверено по коду, судит проектор/пульт по полным данным).
-- Просто варианты ответов дуэли остаются видны гостю, который полезет в консоль.
--
-- ЧТО НЕ ЗАКРЫВАЕТ. «Угадай мелодию» хранит такие же варианты в `pack_rounds.settings.tracks[].accept`
-- (настройки раунда читаются всеми, как и обложка/правила) — это отдельный остаток, в бэклоге HANDOFF.
--
-- ОТКАТ (отдельным запуском): повторить `create or replace function` из 0018 (без `- 'accept'`).
-- ═══════════════════════════════════════════════════════════════

create or replace function public.player_pack_questions(p_pack_id uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(
    to_jsonb(q)
      || jsonb_build_object(
           'answer', (q.answer - 'correct' - 'display' - 'correct_choice' - 'correct_order' - 'correct_pairs' - 'accept'),
           'media', (q.media - 'answer'),
           'answer_note', null)
    order by q.position), '[]'::jsonb)
  from pack_questions q
  join pack_rounds r on r.id = q.round_id
  join packs p on p.id = r.pack_id
  where r.pack_id = p_pack_id
    and q.hidden = false
    and (not p.is_private or p.id in (select pack_id from game_sessions where pack_id is not null));
$$;
grant execute on function public.player_pack_questions(uuid) to anon, authenticated;
