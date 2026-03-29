import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function GET(_req: Request, { params }: { params: { slug: string } }) {
  try {
    const { rows } = await sql`
      SELECT q.*
      FROM questions q
      JOIN subjects s ON s.id = q.subject_id
      WHERE s.slug = ${params.slug}
      ORDER BY RANDOM()
    `;
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
