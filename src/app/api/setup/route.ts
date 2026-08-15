import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS candidates (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        phone VARCHAR(255),
        current_step INT DEFAULT 0,
        answers JSONB DEFAULT '{}'::jsonb,
        status VARCHAR(50) DEFAULT 'In Progress',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;
    return NextResponse.json({ message: 'Table created successfully' }, { status: 200 });
  } catch (error) {
    console.error('Setup error:', error);
    return NextResponse.json({ error }, { status: 500 });
  }
}
