import { sql } from '@vercel/postgres';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import PracticeClient from './PracticeClient';
import ResetButton from '@/components/ResetButton';

interface Subject {
  id: number;
  name: string;
  description: string;
  slug: string;
}

interface Question {
  id: number;
  subject_id: number;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_option: string;
  explanation: string;
}

async function getSubject(slug: string): Promise<Subject | null> {
  try {
    const { rows } = await sql`SELECT * FROM subjects WHERE slug = ${slug}`;
    return rows[0] as Subject ?? null;
  } catch {
    return null;
  }
}

async function getQuestions(slug: string): Promise<Question[]> {
  try {
    const { rows } = await sql`
      SELECT q.*
      FROM questions q
      JOIN subjects s ON s.id = q.subject_id
      WHERE s.slug = ${slug}
      ORDER BY q.id
    `;
    return rows as Question[];
  } catch {
    return [];
  }
}

export default async function OefenenPage({ params }: { params: { slug: string } }) {
  const subject = await getSubject(params.slug);
  if (!subject) notFound();

  const questions = await getQuestions(params.slug);

  return (
    <div>
      <div className="mb-6">
        <Link href="/" className="text-sm text-blue-600 hover:underline">← Terug naar overzicht</Link>
        <div className="flex flex-wrap items-start gap-3 mt-2">
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{subject.name} — Oefenen</h1>
            <p className="text-gray-500 mt-1">{questions.length} vragen beschikbaar</p>
          </div>
          <div className="flex gap-2 shrink-0 flex-wrap">
            <ResetButton slug={params.slug} />
            <Link
              href={`/theorie/${params.slug}`}
              className="text-sm text-blue-600 border border-blue-200 hover:bg-blue-50 px-4 py-2 rounded-lg transition-colors"
            >
              Theorie bekijken
            </Link>
          </div>
        </div>
      </div>

      {questions.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center text-gray-500">
          Geen vragen gevonden voor dit onderwerp.
        </div>
      ) : (
        <PracticeClient questions={questions} subjectSlug={params.slug} />
      )}
    </div>
  );
}
