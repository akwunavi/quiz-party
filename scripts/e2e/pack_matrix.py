"""Используем тот же набор, что на телефонах, дополняем до всех механик."""
from pathlib import Path
import json
import runpy


def make_rounds(rnd, question, theme):
    fixture = runpy.run_path(str(Path(__file__).with_name('theatre-player.py')))['fixture']
    rounds = fixture()
    for r in rounds:
        m = r['mechanic']
        if m == 'four_pics':
            r['questions'][0]['media'] = dict(question=['blue.png', 'answer.jpg'])
        if m == 'melody':
            r['settings']['themes'] = [dict(name='Песня', tracks=[dict(audio='read.wav', correct='Имя')])]
        if m == 'jeopardy':
            r['settings']['themes'] = [dict(name='Кино', tiles=[dict(audio='read.wav', value=10, correct='Кадр')])]
        for q in r['questions']:
            if q['answer']['mode'] == 'free_text':
                q['answer'].setdefault('correct', 'Тест')
                q['answer']['display'] = q['answer']['correct']

    def add(key, *qs):
        rounds.append(dict(rnd, mechanic=key, id=key, questions=list(qs), title_lines=[key]))
    add('standard', dict(question, id='long', question_text='Вопрос с длинным текстом. ' * 10),
        dict(question, id='film', question_text='Что показывают?', media=dict(question=['check.webm'], voice='read.wav')),
        dict(question, id='pairs', question_text='Сопоставьте слова', media={},
             answer=dict(mode='match', left=['1', '2'], right=['А', 'Б'], correct_pairs=['1А', '2Б'], display='1А, 2Б')))
    add('rebus', dict(question, id='puzzle', question_text='Сложите слово',
                      service=dict(word1='ПАР', word2='УСТА'), media=dict(question=['blue.png', 'answer.jpg']),
                      answer=dict(mode='free_text', correct='ПАРУСТ', display='ПАРУСТ')))
    add('thematic_x2', dict(question, id='theme', question_text='Связь вопросов?', media={}))
    add('wager', dict(question, id='topic', question_text='Тема вечера?', service=dict(topic='Кино')))
    add('spy', dict(question, id='artist', question_text='Имя', media=dict(answer=['read.wav'] * 10),
                    answer_note=json.dumps([dict(title=str(i), artist='Имя') for i in range(10)])))
    for m in ['melody_duel', 'maze']:
        add(m, dict(question, id=m + '-track', question_text='Кто поёт в ' + m + '?', media=dict(question=['read.wav'])))
    for i, r in enumerate(rounds):
        r.update(position=i, pack_id='demo', rules=['Дайте ответ'], answers_reveal='after_round', status='ready')
        for j, q in enumerate(r['questions']):
            q.update(position=j, round_id=r['id'], hidden=False, status='ready')
    assert len({r['mechanic'] for r in rounds}) == 18
    return rounds
