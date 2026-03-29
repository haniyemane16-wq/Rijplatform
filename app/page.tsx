import Link from 'next/link';
import { sql } from '@vercel/postgres';

interface Subject {
  id: number;
  name: string;
  description: string;
  slug: string;
  total_questions: number;
  correct_answers: number;
}

const subjectIcons: Record<string, string> = {
  verkeersregels: '🚦',
  voertuigkennis: '🔧',
  gevaarherkenning: '⚠️',
  'lesgevende-vaardigheden': '📋',
  pedagogiek: '🧠',
  wetgeving: '⚖️',
};

async function getSubjectsWithProgress(): Promise<Subject[]> {
  try {
    const { rows } = await sql`
      SELECT
        s.id,
        s.name,
        s.description,
        s.slug,
        COUNT(DISTINCT q.id) AS total_questions,
        COUNT(DISTINCT CASE WHEN p.correct = true THEN p.question_id END) AS correct_answers
      FROM subjects s
      LEFT JOIN questions q ON q.subject_id = s.id
      LEFT JOIN progress p ON p.subject_slug = s.slug
      GROUP BY s.id, s.name, s.description, s.slug
      ORDER BY s.id
    `;
    return rows as Subject[];
  } catch {
    return [];
  }
}

export default async function Home() {
  const subjects = await getSubjectsWithProgress();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Welkom bij het Rijinstructeur Leerplatform</h1>
        <p className="text-gray-600 text-base sm:text-lg">
          Bereid je voor op het CBR-examen met theorie en oefenvragen per onderwerp.
        </p>
      </div>

      <Link
        href="/toets"
        className="block mb-8 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl p-5 sm:p-6 transition-all shadow-sm hover:shadow-md"
      >
        <div className="flex items-center gap-4">
          <span className="text-4xl shrink-0">📝</span>
          <div>
            <h2 className="text-lg sm:text-xl font-bold">Toets modus</h2>
            <p className="text-blue-100 text-sm mt-0.5">
              Oefen met alle vragen uit alle onderwerpen door elkaar — ideaal als eindtoets.
            </p>
          </div>
          <span className="ml-auto text-blue-200 text-xl shrink-0">→</span>
        </div>
      </Link>

      {subjects.length === 0 ? (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
          <p className="text-yellow-800 font-medium text-lg mb-2">Database nog niet gevuld</p>
          <p className="text-yellow-700 mb-4">
            Ga naar <code className="bg-yellow-100 px-1 rounded">/api/seed</code> om de database te vullen met voorbeelddata.
          </p>
          <a
            href="/api/seed"
            className="inline-block bg-yellow-500 text-white px-5 py-2 rounded-lg font-medium hover:bg-yellow-600 transition-colors"
          >
            Database vullen →
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject) => {
            const total = Number(subject.total_questions);
            const correct = Number(subject.correct_answers);
            const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
            const icon = subjectIcons[subject.slug] ?? '📚';

            return (
              <div key={subject.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col gap-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">{icon}</span>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">{subject.name}</h2>
                    <p className="text-sm text-gray-500 mt-1">{subject.description}</p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Voortgang</span>
                    <span>{correct}/{total} correct ({pct}%)</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div
                      className="bg-blue-600 h-2.5 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-2 mt-auto">
                  <Link
                    href={`/theorie/${subject.slug}`}
                    className="flex-1 text-center text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 rounded-lg transition-colors"
                  >
                    Theorie
                  </Link>
                  <Link
                    href={`/oefenen/${subject.slug}`}
                    className="flex-1 text-center text-sm bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors"
                  >
                    Oefenen
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
