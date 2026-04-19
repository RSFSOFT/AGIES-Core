import { NextResponse } from 'next/server';
import { db } from '../../../lib/db';

export async function GET() {
  return NextResponse.json({ settings: db.getSettings() });
}

export async function POST(req: Request) {
  const body = await req.json();
  if (typeof body.sandboxMode === 'boolean') {
    db.setSandboxMode(body.sandboxMode);
    db.logEvent('SYSTEM_ADMIN', `Sandbox mode changed to: ${body.sandboxMode}`, { sandboxMode: body.sandboxMode });
    return NextResponse.json({ success: true, settings: db.getSettings() });
  }
  return NextResponse.json({ success: false }, { status: 400 });
}
