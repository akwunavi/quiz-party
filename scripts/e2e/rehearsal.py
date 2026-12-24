"""Run from the repository root in the isolated browser test container."""
import json
import os
from pathlib import Path
import subprocess
import sys

CASES = {
    'Возврат в игру во время и после ставок': ['bid-resume'],
    'Черновики и отправка после обрыва связи': ['player-reconnect'],
    'Обновление двух вкладок и запуск без сети': ['sw-upgrade'],
    'Сверка часов после потери первого ответа': ['clock-recovery', '--drop-first'],
    'Сверка часов после задержки сети': ['clock-recovery'],
    'Ставки и пауза у пяти команд': ['paired-bids', '--five', '--pause'],
    'Бланки, перенос телефона и ставки на схемах 0026–0028': ['two-phones', '--through-28', '--five'],
    'Пауза ведущего, экран и медиа': ['game-pause', '/report/pause'],
    'Три попытки и повторная отправка': ['reveal-delivery', '/report/reveal'],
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
                        'Получение данных и появление кнопок отсчитываются от общего старта. Минус означает заранее.',
                        'Остаток рассчитан до планового закрытия через 10 секунд.', '',
                        '|Раунд|Команда|Задержка|Данные|Кнопки|Остаток|',
                        '|---:|:---|---:|---:|---:|---:|'])
        for row in json.loads(data.read_text()):
            results.append('|{trial}|{team}|{delay}|{received}|{opened}|{remaining}|'.format(**row))
        (report / 'summary.md').write_text('\n'.join(results) + '\n')
    return int(failed)


if __name__ == '__main__':
    sys.exit(run(Path('/report')))
