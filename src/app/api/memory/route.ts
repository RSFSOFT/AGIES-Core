import { NextResponse } from 'next/server';
import { db } from '../../../lib/db';

export async function GET() {
  const state = db.exportState();
  return NextResponse.json({
    episodic: state.episodic,
    pattern: state.pattern,
    strategic: state.strategic,
    client: state.client,
  });
}
