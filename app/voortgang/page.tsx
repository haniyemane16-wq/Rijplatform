import { sql } from '@vercel/postgres';
import Link from 'next/link';

interface SubjectProgress {
  slug: string;
  name: string;
  total_questions: number;
  answered: number;
  correct_answers: number;
  last_answered: string | null;
}

async function getProgress(): Promise<SubjectProgress[]> {
  try {
    const { rows } = await sql`
      SELECT
        s.slug,
        s.name,
        COUNT(DISTINCT q.id) AS total_questions,
        COUNT(DISTINCT p.question_id) AS answered,
        COUNT(DISTINCT CASE WHEN p.correct = true THEN p.question_id END) AS correct_answers,
        MAX(p.answered_at) AS last_answered
      FROM subjects s
      LEFT JOIN questions q ON q.subject_id = s.id
      LEFT JOIN progress p ON p.subject_slug = s.slug
      GROUP BY s.slug, s.name
      ORDER BY s.id
    `;
    return rows as SubjectProgress[];
  } catch {
    return [];
  }
}

const subjectIcons: Record<string, string> = {
  verkeersregels: '🚦',
  voertuigkennis: '🔧',
  gevaarherkenning: '⚠️',
  'lesgevende-vaardigheden': '📋',
  pedagogiek: '🧠',
  wetgeving: '⚖️',
};

export default async function VoortgangPage() {
  const progress = await getProgress();

  const totalQuestions = progress.reduce((s, p) => s + Number(p.total_questions), 0);
  const totalCorrect = progress.reduce((s, p) => s + Number(p.correct_answers), 0);
  const totalAnswered = progress.reduce((s, p) => s + Number(p.answered), 0);
  const overallPct = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  return (
    <div>
      <div className="mb-8">
        <Link href="/" className="text-sm text-blue-600 hover:underline">← Terug naar overzicht</Link>
        <h1 className="text-3xl font-bold text-gray-900 mt-2">Mijn Voortgang</h1>
        <p className="text-gray-500 mt-1">Overzicht van jouw studieprestaties per onderwerp.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-blue-700">{totalAnswered}</div>
          <div className="text-sm text-blue-600 mt-1">Vragen beantwoord</div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-green-700">{totalCorrect}</div>
          <div className="text-sm text-green-600 mt-1">Correct beantwoord</div>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-purple-700">{overallPct}%</div>
          <div className="text-sm text-purple-600 mt-1">Slagingspercentage</div>
        </div>
      </div>

      <div className="space-y-4">
        {progress.map((item) => {
          const total = Number(item.total_questions);
          const correct = Number(item.correct_answers);
          const answered = Number(item.answered);
          const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
          const coverage = total > 0 ? Math.round((answered / total) * 100) : 0;
          const icon = subjectIcons[item.slug] ?? '📚';

          return (
            <div key={item.slug} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{icon}</span>
                  <h2 className="text-lg font-bold text-gray-900">{item.name}</h2>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/theorie/${item.slug}`}
                    className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Theorie
                  </Link>
                  <Link
                    href={`/oefenen/${item.slug}`}
                    className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Oefenen
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center mb-4">
                <div>
                  <div className="text-xl font-bold text-gray-900">{answered}/{total}</div>
                  <div className="text-xs text-gray-500">Beantwoord</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-green-600">{correct}</div>
                  <div className="text-xs text-gray-500">Correct</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-blue-600">{pct}%</div>
                  <div className="text-xs text-gray-500">Score</div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Vragen gemaakt</span>
                  <span>{coverage}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all"
                    style={{ width: `${coverage}%` }}
                  />
                </div>
              </div>

              {item.last_answered && (
                <p className="text-xs text-gray-400 mt-3">
                  Laatste activiteit: {new Date(item.last_answered).toLocaleDateString('nl-NL', { dateStyle: 'long' })}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
