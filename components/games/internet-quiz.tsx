'use client'

import { useEffect, useState } from 'react'
import { CircleHelp, RotateCcw } from 'lucide-react'
import { PixelButton } from '@/components/pixel-button'
import { discover } from '@/lib/archive-store'
import { QUIZ, QUIZ_ROUND, pickQuiz } from '@/lib/data/games'
import { usePersistentStore } from '@/lib/persistent-store'
import { gameStore } from '@/lib/stores'
import { cn } from '@/lib/utils'

const LETTERS = ['A', 'B', 'C', 'D']

export function InternetQuiz() {
  // 서버 렌더와 맞추기 위해 처음엔 고정 문제, 마운트 후 무작위로 다시 뽑는다
  const [questions, setQuestions] = useState(() => QUIZ.slice(0, QUIZ_ROUND))
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const [games, setGames] = usePersistentStore(gameStore)
  const question = questions[index]

  useEffect(() => setQuestions(pickQuiz()), [])

  const pick = (choice: number) => {
    if (picked !== null) return
    setPicked(choice)
    if (choice === question.answer) setScore((value) => value + 1)
  }

  const next = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1)
      setPicked(null)
      return
    }
    setDone(true)
    setGames((prev) => ({ ...prev, quizBest: Math.max(prev.quizBest ?? 0, score) }))
    discover('internet-quiz')
  }

  const restart = () => {
    setQuestions(pickQuiz())
    setIndex(0)
    setPicked(null)
    setScore(0)
    setDone(false)
  }

  return (
    <div className="border-2 border-aqua/60 bg-black p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 font-pixel text-lg">
        <h2 className="flex items-center gap-2 text-2xl text-aqua">
          <CircleHelp className="h-5 w-5" aria-hidden="true" />
          인터넷 상식 퀴즈
        </h2>
        <p className="text-foreground/60">
          BEST <span className="text-warn">{games.quizBest ?? '-'}</span>/{QUIZ_ROUND}
        </p>
      </div>

      {done ? (
        <div className="py-8 text-center font-pixel" role="status">
          <p className="text-lg text-foreground/60">FINAL SCORE</p>
          <p className="glow text-6xl text-aqua">
            {score} / {questions.length}
          </p>
          <p className="mt-3 text-2xl text-foreground">
            {score === questions.length ? '당신은 진정한 인터넷 원주민!' : score >= 4 ? '그 시절 인터넷 좀 해봤군요 ^^' : '이제부터 박물관을 탐험해보세요!'}
          </p>
          <PixelButton variant="aqua" className="mt-6" onClick={restart}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            새 문제 풀기
          </PixelButton>
        </div>
      ) : (
        <div className="pt-5">
          <p className="font-pixel text-lg text-foreground/60">
            Q{index + 1}. / {questions.length} · SCORE {score}
          </p>
          <p className="mt-1 text-lg leading-relaxed text-foreground">{question.question}</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {question.choices.map((choice, i) => {
              const isAnswer = i === question.answer
              const isPicked = i === picked
              return (
                <li key={choice}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    disabled={picked !== null}
                    aria-pressed={isPicked}
                    className={cn(
                      'flex min-h-12 w-full items-center gap-3 border-2 px-3 text-left transition-colors',
                      picked === null && 'border-[#3a443d] hover:border-aqua hover:text-aqua',
                      picked !== null && isAnswer && 'border-phosphor bg-phosphor/15 text-phosphor',
                      picked !== null && isPicked && !isAnswer && 'border-error bg-error/15 text-error',
                      picked !== null && !isAnswer && !isPicked && 'border-[#2b322d] text-foreground/40',
                    )}
                  >
                    <span className="font-pixel text-2xl">{LETTERS[i]}.</span>
                    <span>{choice}</span>
                  </button>
                </li>
              )
            })}
          </ul>
          {picked !== null && (
            <div className="mt-4 border-l-4 border-warn bg-warn/10 p-3" role="status">
              <p className={cn('font-pixel text-2xl', picked === question.answer ? 'text-phosphor' : 'text-error')}>
                {picked === question.answer ? '정답!' : `오답! 정답은 ${LETTERS[question.answer]}`}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/90">{question.explanation}</p>
              <PixelButton variant="warn" size="sm" className="mt-3" onClick={next}>
                {index + 1 < questions.length ? '다음 문제 ▶' : '결과 보기'}
              </PixelButton>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
