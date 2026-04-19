import { AnomalyEvent, Decision, Forecast, IntelReport, SafetyApproval, SystemLog } from './schema';

class MemorySystem {
  private logs: SystemLog[] = [];
  
  // 4-Layer Memory
  private episodicMemory: Map<string, any> = new Map();
  private patternMemory: Map<string, number> = new Map(); // Concept: Pattern Hash -> Match Count
  private strategicMemory: Map<string, any> = new Map();
  private clientMemory: Map<string, any> = new Map([
    ['ACCT-101', { riskTolerance: 'LOW', maxBudgetFlex: 0.1 }],
    ['ACCT-202', { riskTolerance: 'HIGH', maxBudgetFlex: 0.5 }],
  ]);

  logEvent(agent: string, actionContext: string, payload: any) {
    const log: SystemLog = {
      timestamp: new Date().toISOString(),
      agent,
      actionContext,
      payload
    };
    this.logs.unshift(log);
    // Keep max 100 logs for memory constraints in mock
    if (this.logs.length > 100) this.logs.pop();
  }

  getLogs() {
    return this.logs;
  }

  getClientMemory(accountId: string) {
    return this.clientMemory.get(accountId) || { riskTolerance: 'MEDIUM', maxBudgetFlex: 0.2 };
  }

  saveEpisodic(eventId: string, data: any) {
    this.episodicMemory.set(eventId, data);
  }
}

// Singleton global instance for the in-memory mock running during dev.
export const memory = new MemorySystem();
