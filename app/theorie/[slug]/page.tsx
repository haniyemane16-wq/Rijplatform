import { sql } from '@vercel/postgres';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface TheoryEntry {
  id: number;
  title: string;
  content: string;
}

interface Subject {
  id: number;
  name: string;
  description: string;
  slug: string;
}

async function getSubject(slug: string): Promise<Subject | null> {
  try {
    const { rows } = await sql`SELECT * FROM subjects WHERE slug = ${slug}`;
    return rows[0] as Subject ?? null;
  } catch {
    return null;
  }
}

async function getTheory(subjectId: number): Promise<TheoryEntry[]> {
  try {
    const { rows } = await sql`SELECT * FROM theory WHERE subject_id = ${subjectId} ORDER BY id`;
    return rows as TheoryEntry[];
  } catch {
    return [];
  }
}

function renderContent(content: string) {
  return content.split('\n').map((line, i) => {
    if (line.startsWith('**') && line.endsWith('**')) {
      return <p key={i} className="font-bold text-gray-900 mt-4 mb-1">{line.slice(2, -2)}</p>;
    }
    if (line.startsWith('- ')) {
      return <li key={i} className="ml-4 text-gray-700">{renderInline(line.slice(2))}</li>;
    }
    if (line.trim() === '') return <br key={i} />;
    return <p key={i} className="text-gray-700 leading-relaxed">{renderInline(line)}</p>;
  });
}

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part
  );
}

export default async function TheoriePage({ params }: { params: { slug: string } }) {
  const subject = await getSubject(params.slug);
  if (!subject) notFound();

  const theory = await getTheory(subject.id);

  return (
    <div>
      <div className="mb-6">
        <Link href="/" className="text-sm text-blue-600 hover:underline">← Terug naar overzicht</Link>
        <h1 className="text-3xl font-bold text-gray-900 mt-2">{subject.name} — Theorie</h1>
        <p className="text-gray-500 mt-1">{subject.description}</p>
      </div>

      {theory.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center text-gray-500">
          Geen theorie gevonden voor dit onderwerp.
        </div>
      ) : (
        <div className="space-y-6">
          {theory.map((entry) => (
            <div key={entry.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">{entry.title}</h2>
              <div className="space-y-1">{renderContent(entry.content)}</div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 flex justify-end">
        <Link
          href={`/oefenen/${params.slug}`}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-xl transition-colors"
        >
          Nu oefenen →
        </Link>
      </div>
    </div>
  );
}
