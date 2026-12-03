-- 0020 (10.80): команда — это id, а не название.
-- Раньше teams.name был уникален на всю базу (0001), а регистрация шла
-- «onConflict: name» — вторая команда с тем же названием молча склеивалась
-- с первой (общая строка, общие ответы). Теперь телефон сам задаёт id команды,
-- а название может повторяться (две «Красные» — две разные команды).
-- Прогонять руками в SQL Editor ДО деплоя 10.80. Повторный запуск безопасен.
alter table public.teams drop constraint if exists teams_name_key;
drop index if exists public.teams_name_key;
-- выборка команд игры идёт по game_id — индекс вместо прежнего unique(name)
create index if not exists teams_game_id_idx on public.teams (game_id);
