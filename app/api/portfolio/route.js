import { NextResponse } from 'next/server';
import { savePortfolio, getPortfolio } from '../../../lib/db';

export async function POST(request) {
  try {
    const body = await request.json();
    const { username, name } = body;

    if (!username || !name) {
      return NextResponse.json({ error: 'Username and name are required.' }, { status: 400 });
    }

    if (!/^[a-z0-9-]{2,30}$/.test(username)) {
      return NextResponse.json({ error: 'Username must be 2–30 chars: lowercase letters, numbers, hyphens.' }, { status: 400 });
    }

    const result = savePortfolio(username, body);
    return NextResponse.json({ success: true, username: result.username });
  } catch (err) {
    console.error('Save portfolio error:', err);
    return NextResponse.json({ error: 'Failed to save portfolio.' }, { status: 500 });
  }
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get('username');

  if (!username) {
    return NextResponse.json({ error: 'Username required.' }, { status: 400 });
  }

  const portfolio = getPortfolio(username);
  if (!portfolio) {
    return NextResponse.json({ error: 'Portfolio not found.' }, { status: 404 });
  }

  return NextResponse.json(portfolio.data);
}
