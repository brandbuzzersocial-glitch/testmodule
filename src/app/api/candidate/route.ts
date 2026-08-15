import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, fullName, phone, currentStep, answers, status } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Upsert the candidate
    const result = await sql`
      INSERT INTO candidates (email, full_name, phone, current_step, answers, status, updated_at)
      VALUES (${email}, ${fullName || ''}, ${phone || ''}, ${currentStep || 0}, ${answers ? JSON.stringify(answers) : '{}'}, ${status || 'In Progress'}, CURRENT_TIMESTAMP)
      ON CONFLICT (email)
      DO UPDATE SET
        full_name = EXCLUDED.full_name,
        phone = EXCLUDED.phone,
        current_step = EXCLUDED.current_step,
        answers = EXCLUDED.answers,
        status = EXCLUDED.status,
        updated_at = CURRENT_TIMESTAMP
      RETURNING *;
    `;

    return NextResponse.json(result.rows[0], { status: 200 });
  } catch (error) {
    console.error('Error upserting candidate:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
