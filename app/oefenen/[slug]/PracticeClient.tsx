'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';

interface Question {
  id: number;
  subject_id: number;
  subject_slug?: string; // set when used in toets modus
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_option: string;
  explanation: string;
}

interface AnswerRecord {
  question: Question;
  selected: string;
  correct: boolean;
}

interface Props {
  questions: Question[];
  subjectSlug: string;
}

const OPTIONS = ['A', 'B', 'C', 'D'] as const;
const OPTION_KEYS: Record<string, keyof Question> = {
  A: 'option_a',
  B: 'option_b',
  C: 'option_c',
  D: 'option_d',
};

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function PracticeClient({ questions, subjectSlug }: Props) {
  const [shuffled] = useState(() => shuffle(questions));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [finished, setFinished] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const current = shuffled[currentIndex];
  const isAnswered = selected !== null;
  const isCorrect = selected === current?.correct_option;

  const handleSelect = useCallback(
    async (option: string) => {
      if (isAnswered || submitting) return;
      setSelected(option);
      setSubmitting(true);

      const correct = option === current.correct_option;
      setAnswers((prev) => [...prev, { question: current, selected: option, correct }]);

      try {
        await fetch('/api/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            subject_slug: current.subject_slug ?? subjectSlug,
            question_id: current.id,
            correct,
          }),
        });
      } catch {
        // best-effort
      }
      setSubmitting(false);
    },
    [isAnswered, submitting, current, subjectSlug]
  );

  const handleNext = useCallback(() => {
    if (currentIndex + 1 >= shuffled.length) {
      setFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelected(null);
    }
  }, [currentIndex, shuffled.length]);

  const handleRestart = useCallback(() => {
    setCurrentIndex(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
  }, []);

  if (finished) {
    const sessionCorrect = answers.filter((a) => a.correct).length;
    const sessionAnswered = answers.length;
    const pct = Math.round((sessionCorrect / sessionAnswered) * 100);
    const passed = pct >= 70;
    const wrongAnswers = answers.filter((a) => !a.correct);

    return (
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Score card */}
        <div
          className={`rounded-2xl border-2 p-6 sm:p-8 text-center ${
            passed ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'
          }`}
        >
          <div className="text-5xl mb-3">{passed ? '🎉' : '📚'}</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {passed ? 'Goed gedaan!' : 'Blijf oefenen!'}
          </h2>
          <p className="text-gray-600 mb-1">
            <strong>{sessionCorrect}</strong> van de <strong>{sessionAnswered}</strong> vragen goed (
            {pct}%)
          </p>
          <p className="text-sm text-gray-500 mb-6">
            {passed
              ? 'Je scoort boven de 70% slagingsgrens.'
              : 'Je hebt minimaal 70% nodig om te slagen.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handleRestart}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-xl transition-colors"
            >
              Opnieuw proberen
            </button>
            <Link
              href="/"
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-6 py-2.5 rounded-xl transition-colors text-center"
            >
              Naar overzicht
            </Link>
          </div>
        </div>

        {/* Wrong answers review */}
        {wrongAnswers.length > 0 && (
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              Foute antwoorden ({wrongAnswers.length})
            </h3>
            <div className="space-y-4">
              {wrongAnswers.map(({ question, selected: userSelected }, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5"
                >
                  <p className="font-semibold text-gray-900 mb-3 text-sm sm:text-base">
                    {question.question_text}
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2 text-red-700 bg-red-50 rounded-lg px-3 py-2">
                      <span className="font-bold shrink-0">✗ Jij:</span>
                      <span>
                        {userSelected}. {question[OPTION_KEYS[userSelected]] as string}
                      </span>
                    </div>
                    <div className="flex items-start gap-2 text-green-700 bg-green-50 rounded-lg px-3 py-2">
                      <span className="font-bold shrink-0">✓ Correct:</span>
                      <span>
                        {question.correct_option}.{' '}
                        {question[OPTION_KEYS[question.correct_option]] as string}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-3 border-t border-gray-100 pt-3">
                    {question.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {wrongAnswers.length === 0 && (
          <p className="text-center text-green-700 font-medium">
            Perfect — alle vragen goed beantwoord!
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>
            Vraag {currentIndex + 1} van {shuffled.length}
          </span>
          <span className="text-green-600 font-medium">
            {answers.filter((a) => a.correct).length} correct
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all"
            style={{ width: `${(currentIndex / shuffled.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-8">
        <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-5 leading-snug">
          {current.question_text}
        </h2>

        <div className="space-y-3">
          {OPTIONS.map((opt) => {
            const optionText = current[OPTION_KEYS[opt]] as string;
            const isSelected = selected === opt;
            const isCorrectOpt = opt === current.correct_option;

            let buttonClass =
              'w-full text-left px-4 py-3 rounded-xl border-2 font-medium text-sm transition-all ';

            if (!isAnswered) {
              buttonClass +=
                'border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-800 cursor-pointer';
            } else if (isCorrectOpt) {
              buttonClass += 'border-green-500 bg-green-50 text-green-800';
            } else if (isSelected && !isCorrectOpt) {
              buttonClass += 'border-red-400 bg-red-50 text-red-800';
            } else {
              buttonClass += 'border-gray-200 bg-gray-50 text-gray-400 cursor-default';
            }

            return (
              <button
                key={opt}
                onClick={() => handleSelect(opt)}
                disabled={isAnswered || submitting}
                className={buttonClass}
              >
                <span className="inline-block w-6 font-bold text-current mr-2">{opt}.</span>
                {optionText}
                {isAnswered && isCorrectOpt && (
                  <span className="ml-2 text-green-600">✓</span>
                )}
                {isAnswered && isSelected && !isCorrectOpt && (
                  <span className="ml-2 text-red-500">✗</span>
                )}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div
            className={`mt-5 p-4 rounded-xl border ${
              isCorrect ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'
            }`}
          >
            <p className="text-sm font-semibold mb-1 text-gray-900">
              {isCorrect
                ? '✅ Correct!'
                : `❌ Fout — Het juiste antwoord is: ${current.correct_option}`}
            </p>
            <p className="text-sm text-gray-700">{current.explanation}</p>
          </div>
        )}

        {isAnswered && (
          <button
            onClick={handleNext}
            className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            {currentIndex + 1 >= shuffled.length ? 'Resultaten bekijken' : 'Volgende vraag →'}
          </button>
        )}
      </div>
    </div>
  );
}
