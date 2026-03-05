import { NextResponse } from 'next/server';
import { getAllPortfolios } from '../../../lib/db';

export async function GET() {
  try {
    const portfolios = getAllPortfolios();
    return NextResponse.json(portfolios);
  } catch (err) {
    console.error('List portfolios error:', err);
    return NextResponse.json({ error: 'Failed to fetch portfolios.' }, { status: 500 });
  }
}
