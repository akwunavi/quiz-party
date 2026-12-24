"""Run from the repository root in the isolated browser test container."""
import json
import os
from pathlib import Path
import subprocess
import sys

CASES = {
    'Ответ без сети и два продления спринта с пульта': ['sprint-extension'],
    'Связь после паузы, черновик и поздняя правка': ['game-pause', '/report/reconnect', '--reconnect'],
    'Три перезапуска сервера и обрыв связи у всех семи экранов': ['game-restart'],
    'Пульт, табло, финал и файл ответов': ['admin-results', '/report/results'],
    'Отмена смены пакета и устаревший выбор': ['host-pack-switch'],
    'Пульт ведущего с телефонами и бумажными ответами': ['host-first', '/report/host-first'],
    'Два пульта, конфликт оценок и баллов после обрыва связи': ['two-host-scores'],
    'Повтор вопроса, правки и пересчёт после перезагрузки': ['score-recovery'],
    'Сверка часов после возврата и потери ответа': ['clock-recovery', '--resume'],
    'Мелодия, обрыв связи при завершении отрывка и двойная оценка': ['melody-recovery'],
    'Возврат в игру во время и после ставок': ['bid-resume'],
    'Черновики и отправка после обрыва связи': ['player-reconnect'],
    'Обновление двух вкладок и запуск без сети': ['sw-upgrade'],
    'Сверка часов после потери первого ответа': ['clock-recovery', '--drop-first'],
    'Сверка часов после задержки сети': ['clock-recovery'],
    'Ставки и пауза у пяти команд': ['paired-bids', '--five', '--pause'],
    'Бланки, перенос телефона и ставки на схемах 0026–0028': ['two-phones', '--through-28', '--five'],
    'Закрытие пульта и одновременные команды двух ведущих': ['remote-recovery'],
    'Перезагрузка проектора и восстановление медиа вопроса': ['projector-recovery'],
    'Пауза ведущего, экран и медиа': ['game-pause', '/report/pause', '--five'],
    'Три попытки и повторная отправка': ['reveal-delivery', '/report/reveal'],
    'Три попытки, обрыв связи у проектора и команды, перезагрузка на разборе': ['reveal-recovery'],
    'Восстановление после отказа в приёме ответа': ['answer-delivery'],
}


def run(report):
    results = ['## Репетиция игры', '']
    failed = False
    for name, (script, *args) in CASES.items():
        print(f'::group::{name}')
        try:
            subprocess.run([sys.executable, '-B', '-u', f'scripts/e2e/{script}.py', 'dist', *args],
                           env=dict(os.environ, QP_REPORT_DIR=str(report)), check=True, timeout=240)
            if script == 'paired-bids':
                samples = json.loads((report / 'measurements.json').read_text())
                assert len(samples) == 25
            status = '✅'
        except (subprocess.SubprocessError, AssertionError, OSError, ValueError) as error:
            failed = True
            print(f'::error::{name} — {error}')
            status = '❌'
        print('::endgroup::')
        results.append(f'- {status} {name}')
        (report / 'summary.md').write_text('\n'.join(results) + '\n')
    data = report / 'measurements.json'
    if data.exists():
        results.extend(['', '### Угадай мелодию · время в миллисекундах',
                        'Данные, проверка таймера и кнопки отсчитываются от общего старта. Минус означает заранее.',
                        'По часам игры — тот же момент проверки с поправкой на время сервера. '
                        'До DOM — от проверки таймера до появления пяти кнопок в разметке. '
                        'Разметка — время до подтверждения их размера браузером. Физическую отрисовку не измеряем.',
                        'Прочерк означает, что отдельной проверки таймера не зафиксировано. '
                        'Остаток рассчитан до планового закрытия через 10 секунд.', '',
                        '|Раунд|Команда|Задержка|Данные|Таймер|По часам игры|До DOM|Разметка|Кнопки|Остаток|',
                        '|---:|:---|---:|---:|---:|---:|---:|---:|---:|---:|'])
        for row in json.loads(data.read_text()):
            wake = row.get('wake')
            row['until_dom'] = '—' if wake is None else row['dom'] - wake
            row['layout'] = row['opened'] - row['dom']
            if wake is None:
                row['wake'] = row['corrected'] = '—'
            results.append('|{trial}|{team}|{delay}|{received}|{wake}|{corrected}|{until_dom}|{layout}|{opened}|{remaining}|'.format(**row))
        (report / 'summary.md').write_text('\n'.join(results) + '\n')
    return int(failed)


if __name__ == '__main__':
    sys.exit(run(Path('/report')))
