import { expect, it } from 'vitest'
import { melodyAnswerEnd } from '../melodyWindow'
import { windowState } from '../liveWindow'
import { melodyPass } from '../melody'

const deadline = new Date(20000).toISOString()
it('обе команды теряют возможность отправки ровно на нуле', () => {
  for (const stage of ['answering','passed'] as const) {
    const end = melodyAnswerEnd({ stage, deadline })
    expect(windowState(19999,0,end)).toBe('open')
    expect(windowState(20000,0,end)).toBe('closed')
    expect(windowState(20001,0,end)).toBe('closed')
  }
})
it('таймер аудио не закрывает ответ, снятый таймер ответа его не возобновляет', () => {
  expect(melodyAnswerEnd({ stage: 'snippet', deadline })).toBe(0)
  expect(melodyAnswerEnd({ stage: 'answering' })).toBe(-1)
  expect(melodyAnswerEnd({ stage: 'passed', answerClosed: true })).toBe(-1)
  expect(melodyAnswerEnd({ stage: 'passed', deadline: 'bad' })).toBe(-1)
  expect(melodyAnswerEnd(melodyPass({ key: '0-1', turn: 0, order: ['a','b'],
    stage: 'answering', deadline, answerClosed: true }))).toBe(0)
})
