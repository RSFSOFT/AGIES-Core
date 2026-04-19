import { NextResponse } from 'next/server';
import { runSandboxSimulation } from '../../../lib/simulator';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const days = body.days || 30;
    const accounts = body.accounts || 1000;
    
    // Executes the massive simulation requested in the prompt
    runSandboxSimulation(days, accounts);
    
    return NextResponse.json({ success: true, message: `Simulated ${days} days across ${accounts} accounts.` });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
