-- ═══════════════════════════════════════════════════════════════
-- QUIZ PARTY · Миграция 0022: строки-итоги «Лабиринта» (`q-maze-res-…`) — служебные, телефон их писать не может
-- Запуск: Supabase Dashboard → SQL Editor → вставить целиком → Run
--
-- ПРОГНАТЬ ВРУЧНУЮ на единственной живой базе (ivan-quiz-party.ru). Модель к базе сама НЕ применяет. Только DDL
-- (одна функция); проверка — отдельным файлом `0022_maze_result_guard_verify.sql` ПОСЛЕ этого. Идемпотентна.
-- НЕОБЯЗАТЕЛЬНА: без неё игра работает как раньше. Требует, чтобы 0018 уже стояла (триггер создаётся ею).
--
-- ЗАЧЕМ. Очки раунда «Лабиринта» попадают в подсчёт строкой `q-maze-res-<раунд>` (`stake` = очки команды), как итог блица
-- (`q-blitz`). Триггер 0018 отбрасывает записи НЕ-редактора в служебные ссылки `q-paper-`/`q-adjust-`/`q-blitz`; `q-maze-res-`
-- в списке нет, и гость с консолью мог бы записать СЕБЕ строку-итог со `stake` до 100. Теперь `q-maze-res-` служебный префикс.
-- Строки ходов `q-maze-<раунд>-<ход>` и `-door` в подсчёт НЕ идут и остаются доступными телефону.
--
-- ЧТО БУДЕТ, ЕСЛИ НЕ ПРОГНАТЬ. Ничего не сломается; остаётся тот же риск, что у «Дуэли мелодий»: накрутка через консоль.
--
-- ОТКАТ (отдельным запуском): повторить `create or replace function` из 0018 (без `|q-maze-res-`).
-- ═══════════════════════════════════════════════════════════════

create or replace function public.answers_service_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  -- роли вне RLS (SQL Editor, service_role) — доверенные
  if coalesce((select r.rolsuper or r.rolbypassrls from pg_roles r
               where r.rolname = case when current_setting('role') = 'none' then session_user::text else current_setting('role') end), false) then
    if tg_op = 'DELETE' then return old; end if;
    return new;
  end if;
  if public.is_editor() then
    if tg_op = 'DELETE' then return old; end if;
    return new;
  end if;

  if tg_op = 'DELETE' then
    return old;                         -- удаление и так только у редактора (RLS answers_delete)
  end if;
  if new.question_ref ~ '^(q-paper-|q-adjust-|q-blitz|q-maze-res-)'
     or (tg_op = 'UPDATE' and old.question_ref ~ '^(q-paper-|q-adjust-|q-blitz|q-maze-res-)') then
    return null;                        -- служебные строки пишет только ведущий
  end if;
  if new.stake is not null and (new.stake < 0 or new.stake > 100) then
    return null;                        -- ставка игрока ограничена 0…100
  end if;
  return new;
end $$;
