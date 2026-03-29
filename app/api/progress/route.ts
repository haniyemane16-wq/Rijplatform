import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { subject_slug, question_id, correct } = body;

    if (!subject_slug || !question_id || typeof correct !== 'boolean') {
      return NextResponse.json({ error: 'Ongeldige invoer' }, { status: 400 });
    }

    await sql`
      INSERT INTO progress (subject_slug, question_id, correct)
      VALUES (${subject_slug}, ${question_id}, ${correct})
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
