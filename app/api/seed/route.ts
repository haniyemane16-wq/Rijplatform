import { NextResponse } from 'next/server';
import { createTables } from '@/lib/db';
import { sql } from '@vercel/postgres';
import { subjects, theory, questions } from '@/lib/seed-data';

export async function GET() {
  try {
    await createTables();

    // Clear existing data
    await sql`DELETE FROM progress`;
    await sql`DELETE FROM questions`;
    await sql`DELETE FROM theory`;
    await sql`DELETE FROM subjects`;

    // Insert subjects
    const subjectIds: Record<string, number> = {};
    for (const subject of subjects) {
      const { rows } = await sql`
        INSERT INTO subjects (name, description, slug)
        VALUES (${subject.name}, ${subject.description}, ${subject.slug})
        RETURNING id
      `;
      subjectIds[subject.slug] = rows[0].id;
    }

    // Insert theory
    for (const [slug, entries] of Object.entries(theory)) {
      const subjectId = subjectIds[slug];
      if (!subjectId) continue;
      for (const entry of entries) {
        await sql`
          INSERT INTO theory (subject_id, title, content)
          VALUES (${subjectId}, ${entry.title}, ${entry.content})
        `;
      }
    }

    // Insert questions
    let totalQuestions = 0;
    for (const [slug, qs] of Object.entries(questions)) {
      const subjectId = subjectIds[slug];
      if (!subjectId) continue;
      for (const q of qs) {
        await sql`
          INSERT INTO questions (subject_id, question_text, option_a, option_b, option_c, option_d, correct_option, explanation)
          VALUES (
            ${subjectId},
            ${q.question_text},
            ${q.option_a},
            ${q.option_b},
            ${q.option_c},
            ${q.option_d},
            ${q.correct_option},
            ${q.explanation}
          )
        `;
        totalQuestions++;
      }
    }

    return NextResponse.json({
      success: true,
      message: `Database gevuld met ${subjects.length} onderwerpen en ${totalQuestions} vragen.`,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}
