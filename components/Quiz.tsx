'use client'

import { useState, useCallback } from 'react'
import { questions, categoryColors, type Question, type Category } from '@/data/questions'

type Phase = 'start' | 'playing' | 'feedback' | 'results'

interface GameState {
  phase: Phase
  currentIndex: number
  selectedAnswer: number | null
  score: number
  answers: (number | null)[]
  shuffledQuestions: Question[]
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const categoryIcons: Record<Category, string> = {
  'Positionierung': '🎯',
  'Nachfrage': '📈',
  'Conversion': '⚡',
  'Angebot': '💎',
  'Gründung': '🚀',
  'KI & Compliance': '🤖',
  'Fördermittel': '💰',
}

export default function Quiz() {
  const [state, setState] = useState<GameState>({
    phase: 'start',
    currentIndex: 0,
    selectedAnswer: null,
    score: 0,
    answers: [],
    shuffledQuestions: [],
  })

  const start = useCallback(() => {
    setState({
      phase: 'playing',
      currentIndex: 0,
      selectedAnswer: null,
      score: 0,
      answers: [],
      shuffledQuestions: shuffle(questions),
    })
  }, [])

  const selectAnswer = useCallback((idx: number) => {
    if (state.phase !== 'playing') return
    setState(s => ({ ...s, selectedAnswer: idx, phase: 'feedback' }))
  }, [state.phase])

  const next = useCallback(() => {
    const { currentIndex, selectedAnswer, score, answers, shuffledQuestions } = state
    const q = shuffledQuestions[currentIndex]
    const isCorrect = selectedAnswer !== null && q.answers[selectedAnswer].correct
    const newScore = isCorrect ? score + 1 : score
    const newAnswers = [...answers, selectedAnswer]
    const nextIndex = currentIndex + 1

    if (nextIndex >= shuffledQuestions.length) {
      setState(s => ({ ...s, score: newScore, answers: newAnswers, phase: 'results' }))
    } else {
      setState(s => ({
        ...s,
        score: newScore,
        answers: newAnswers,
        currentIndex: nextIndex,
        selectedAnswer: null,
        phase: 'playing',
      }))
    }
  }, [state])

  const restart = useCallback(() => {
    setState(s => ({ ...s, phase: 'start' }))
  }, [])

  if (state.phase === 'start') return <StartScreen onStart={start} />
  if (state.phase === 'results') return <ResultsScreen state={state} onRestart={restart} />

  const q = state.shuffledQuestions[state.currentIndex]
  const total = state.shuffledQuestions.length
  const progress = (state.currentIndex / total) * 100
  const colors = categoryColors[q.category]

  return (
    <div className="min-h-screen bg-[#0F0F1A] text-white flex flex-col">
      {/* Header */}
      <header className="px-4 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold text-white tracking-tight">Strukturwerk</span>
          <span className="text-white/20">|</span>
          <span className="text-sm text-white/40">Beratungs-Quiz</span>
        </div>
        <div className="text-sm text-white/40">
          {state.currentIndex + 1} / {total}
        </div>
      </header>

      {/* Progress bar */}
      <div className="h-1 bg-white/5">
        <div
          className="h-full bg-[#E85D2E] transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 max-w-2xl mx-auto w-full">
        {/* Category badge */}
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium mb-6 ${colors.bg} ${colors.text} ${colors.border}`}>
          <span>{categoryIcons[q.category]}</span>
          <span>{q.category}</span>
        </div>

        {/* Scenario */}
        <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">
          <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Situation</p>
          <p className="text-white/80 text-sm leading-relaxed">{q.scenario}</p>
        </div>

        {/* Question */}
        <h2 className="text-xl font-bold text-white text-center mb-6 leading-snug">
          {q.question}
        </h2>

        {/* Answers */}
        <div className="w-full space-y-3">
          {q.answers.map((answer, idx) => {
            const isSelected = state.selectedAnswer === idx
            const isCorrect = answer.correct
            const showFeedback = state.phase === 'feedback'

            let btnClass = 'w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 text-sm leading-relaxed '

            if (!showFeedback) {
              btnClass += 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 text-white/80 cursor-pointer'
            } else if (isSelected && isCorrect) {
              btnClass += 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200 cursor-default'
            } else if (isSelected && !isCorrect) {
              btnClass += 'border-red-500/50 bg-red-500/15 text-red-200 cursor-default'
            } else if (!isSelected && isCorrect) {
              btnClass += 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300/70 cursor-default'
            } else {
              btnClass += 'border-white/5 bg-white/3 text-white/30 cursor-default'
            }

            return (
              <button
                key={idx}
                onClick={() => selectAnswer(idx)}
                disabled={showFeedback}
                className={btnClass}
              >
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full border border-current/30 flex items-center justify-center text-xs font-bold opacity-60 mt-0.5">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{answer.text}</span>
                  {showFeedback && isCorrect && (
                    <span className="ml-auto flex-shrink-0 text-emerald-400 mt-0.5">✓</span>
                  )}
                  {showFeedback && isSelected && !isCorrect && (
                    <span className="ml-auto flex-shrink-0 text-red-400 mt-0.5">✗</span>
                  )}
                </div>
              </button>
            )
          })}
        </div>

        {/* Feedback explanation */}
        {state.phase === 'feedback' && state.selectedAnswer !== null && (
          <div className="w-full mt-5 p-5 rounded-xl bg-white/5 border border-white/10 animate-in fade-in duration-300">
            <div className="flex items-center gap-2 mb-3">
              {q.answers[state.selectedAnswer].correct ? (
                <>
                  <span className="text-emerald-400 text-lg">✓</span>
                  <span className="text-emerald-400 font-semibold text-sm">Richtig!</span>
                </>
              ) : (
                <>
                  <span className="text-red-400 text-lg">✗</span>
                  <span className="text-red-400 font-semibold text-sm">Nicht ganz.</span>
                </>
              )}
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              {q.answers[state.selectedAnswer].explanation}
            </p>
            <button
              onClick={next}
              className="mt-4 w-full py-3 bg-[#E85D2E] hover:bg-[#d04f23] text-white font-semibold rounded-xl transition-colors text-sm"
            >
              {state.currentIndex + 1 >= state.shuffledQuestions.length ? 'Ergebnis anzeigen →' : 'Weiter →'}
            </button>
          </div>
        )}
      </main>

      {/* Score bar */}
      <div className="px-4 pb-6 text-center">
        <span className="text-xs text-white/30">
          Richtig beantwortet: {state.score} von {state.currentIndex + (state.phase === 'feedback' && state.selectedAnswer !== null && questions.find(x => x.id === state.shuffledQuestions[state.currentIndex].id)?.answers[state.selectedAnswer!].correct ? 1 : 0)}
        </span>
      </div>
    </div>
  )
}

function StartScreen({ onStart }: { onStart: () => void }) {
  const categories = Object.keys(categoryColors) as Category[]

  return (
    <div className="min-h-screen bg-[#0F0F1A] text-white flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full text-center">
        {/* Logo area */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#E85D2E] uppercase tracking-widest mb-3">Strukturwerk Beratung</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
            Beratungs-<span className="text-[#E85D2E]">Quiz</span>
          </h1>
          <p className="text-white/50 text-lg leading-relaxed">
            Teste dein unternehmerisches Denken mit praxisnahen Szenarien aus der Welt der Unternehmensberatung.
          </p>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-center gap-8 mb-8">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">28</div>
            <div className="text-xs text-white/40 mt-1">Fragen</div>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <div className="text-2xl font-bold text-white">7</div>
            <div className="text-xs text-white/40 mt-1">Kategorien</div>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <div className="text-2xl font-bold text-white">~15</div>
            <div className="text-xs text-white/40 mt-1">Minuten</div>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => {
            const c = categoryColors[cat]
            return (
              <span key={cat} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${c.bg} ${c.text} ${c.border}`}>
                <span>{categoryIcons[cat]}</span>
                {cat}
              </span>
            )
          })}
        </div>

        <button
          onClick={onStart}
          className="w-full py-4 bg-[#E85D2E] hover:bg-[#d04f23] text-white font-bold rounded-2xl text-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#E85D2E]/20"
        >
          Quiz starten →
        </button>

        <p className="mt-4 text-xs text-white/20">
          Die Fragen werden zufällig gemischt.
        </p>
      </div>
    </div>
  )
}

function ResultsScreen({ state, onRestart }: { state: GameState; onRestart: () => void }) {
  const { score, shuffledQuestions, answers } = state
  const total = shuffledQuestions.length
  const pct = Math.round((score / total) * 100)

  let verdict = ''
  let color = ''
  if (pct >= 80) { verdict = 'Ausgezeichnet!'; color = 'text-emerald-400' }
  else if (pct >= 60) { verdict = 'Gut gemacht!'; color = 'text-blue-400' }
  else if (pct >= 40) { verdict = 'Solide Basis!'; color = 'text-amber-400' }
  else { verdict = 'Viel Potenzial!'; color = 'text-orange-400' }

  // Category performance
  const catStats: Record<string, { correct: number; total: number }> = {}
  shuffledQuestions.forEach((q, i) => {
    const cat = q.category
    if (!catStats[cat]) catStats[cat] = { correct: 0, total: 0 }
    catStats[cat].total++
    if (answers[i] !== null && answers[i] !== undefined && q.answers[answers[i]!].correct) {
      catStats[cat].correct++
    }
  })

  return (
    <div className="min-h-screen bg-[#0F0F1A] text-white flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full">
        <div className="text-center mb-8">
          <p className="text-sm font-semibold text-[#E85D2E] uppercase tracking-widest mb-3">Ergebnis</p>
          <h2 className={`text-4xl font-extrabold mb-2 ${color}`}>{verdict}</h2>
          <div className="text-6xl font-extrabold text-white mb-2">{pct}<span className="text-2xl text-white/30">%</span></div>
          <p className="text-white/50">{score} von {total} Fragen richtig beantwortet</p>
        </div>

        {/* Score ring visual */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
            <circle cx="60" cy="60" r="50" fill="none" stroke="white" strokeOpacity="0.05" strokeWidth="10" />
            <circle
              cx="60" cy="60" r="50"
              fill="none"
              stroke="#E85D2E"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 50}`}
              strokeDashoffset={`${2 * Math.PI * 50 * (1 - pct / 100)}`}
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold">{score}/{total}</span>
          </div>
        </div>

        {/* Category breakdown */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">
          <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">Ergebnis nach Kategorie</h3>
          <div className="space-y-3">
            {Object.entries(catStats).map(([cat, stats]) => {
              const catColor = categoryColors[cat as Category]
              const catPct = Math.round((stats.correct / stats.total) * 100)
              return (
                <div key={cat}>
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-medium ${catColor.text}`}>
                      {categoryIcons[cat as Category]} {cat}
                    </span>
                    <span className="text-xs text-white/40">{stats.correct}/{stats.total}</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${catPct >= 75 ? 'bg-emerald-500' : catPct >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                      style={{ width: `${catPct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#E85D2E]/10 border border-[#E85D2E]/20 rounded-2xl p-5 mb-6 text-center">
          <p className="text-sm text-white/70 leading-relaxed">
            Möchtest du dein unternehmerisches Denken weiterentwickeln?{' '}
            <span className="text-[#E85D2E] font-semibold">Strukturwerk Beratung</span> hilft dir dabei.
          </p>
          <a
            href="mailto:info@strukturwerk-beratung.de"
            className="inline-block mt-3 text-sm font-semibold text-[#E85D2E] hover:underline"
          >
            Kontakt aufnehmen →
          </a>
        </div>

        <button
          onClick={onRestart}
          className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-2xl transition-colors text-sm"
        >
          Nochmal spielen
        </button>
      </div>
    </div>
  )
}
