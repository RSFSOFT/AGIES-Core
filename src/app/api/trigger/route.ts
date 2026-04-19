import { NextResponse } from 'next/server';
import {
  EventDetectionAgent,
  IntelligenceAgent,
  DecisionAgent,
  ForecastAgent,
  SafetyGovernorAgent,
  ExecutionAgent,
} from '../../../lib/agents';

// Example Trigger for the Autonomous Cycle
export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // 1. Detection Phase
    const event = EventDetectionAgent.detect(body);
    
    // Strict Rule: Halt on clarification
    if ((event as any).status === 'NEEDS_CLARIFICATION') {
        return NextResponse.json({ success: false, status: 'NEEDS_CLARIFICATION', message: 'Missing critical logic data.' });
    }

    // 2. Intelligence Phase
    const intel = IntelligenceAgent.analyze(event);
    
    // 3. Decision Phase
    const decision = DecisionAgent.decide(intel);
    
    // 4. Forecast Phase
    const forecast = ForecastAgent.simulate(decision);
    
    // 5. Safety Governor Evaluation Phase
    const approval = SafetyGovernorAgent.evaluate(decision, forecast, intel);
    
    // 6. Execution Phase
    ExecutionAgent.execute(decision, approval);
    
    return NextResponse.json({ success: true, eventId: event.eventId });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
