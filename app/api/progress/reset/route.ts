import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get('slug');

    if (!slug) {
      return NextResponse.json({ error: 'slug vereist' }, { status: 400 });
    }

    await sql`DELETE FROM progress WHERE subject_slug = ${slug}`;
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
