import { sql } from '@vercel/postgres';
import Link from 'next/link';
import PracticeClient from '../oefenen/[slug]/PracticeClient';

async function getAllQuestions() {
  try {
    const { rows } = await sql`
      SELECT q.*, s.slug AS subject_slug
      FROM questions q
      JOIN subjects s ON s.id = q.subject_id
      ORDER BY q.id
    `;
    return rows;
  } catch {
    return [];
  }
}

export default async function ToetsPage() {
  const questions = await getAllQuestions();

  return (
    <div>
      <div className="mb-6">
        <Link href="/" className="text-sm text-blue-600 hover:underline">
          ← Terug naar overzicht
        </Link>
        <div className="mt-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Toets modus</h1>
          <p className="text-gray-500 mt-1">
            Alle {questions.length} vragen uit alle onderwerpen door elkaar
          </p>
        </div>
      </div>

      {questions.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center text-gray-500">
          Geen vragen gevonden. Vul eerst de database via{' '}
          <a href="/api/seed" className="text-blue-600 underline">
            /api/seed
          </a>
          .
        </div>
      ) : (
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        <PracticeClient questions={questions as any} subjectSlug="toets" />
      )}
    </div>
  );
}
