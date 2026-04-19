import fs from 'fs';
import path from 'path';

// Define the shape of our persistent database
export interface DBState {
  logs: any[];
  episodic: Map<string, any>;
  pattern: Map<string, number>;
  strategic: Map<string, any>;
  client: Map<string, any>;
  settings: {
    sandboxMode: boolean;
  };
}

const DB_FILE = path.join(process.cwd(), 'local-memory.json');

class LocalDB {
  private state: any = {
    logs: [],
    episodic: [],
    pattern: [],
    strategic: [],
    client: [
      ['ACCT-101', { riskTolerance: 'LOW', maxBudgetFlex: 0.1 }],
      ['ACCT-202', { riskTolerance: 'HIGH', maxBudgetFlex: 0.5 }],
    ],
    settings: {
      sandboxMode: true
    }
  };

  constructor() {
    this.init();
  }

  private init() {
    if (fs.existsSync(DB_FILE)) {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        this.state = JSON.parse(raw);
      } catch (e) {
        console.error('Failed to parse local DB', e);
      }
    } else {
      this.persist();
    }
  }

  private persist() {
    fs.writeFileSync(DB_FILE, JSON.stringify(this.state, null, 2));
  }

  // --- MEMORY 4-LAYER IO ---
  
  getSettings() {
    return this.state.settings;
  }

  setSandboxMode(mode: boolean) {
    this.state.settings.sandboxMode = mode;
    this.persist();
  }

  logEvent(agent: string, actionContext: string, payload: any) {
    this.state.logs.unshift({
      timestamp: new Date().toISOString(),
      agent,
      actionContext,
      payload
    });
    if (this.state.logs.length > 500) this.state.logs.pop();
    this.persist();
  }

  getLogs() {
    return this.state.logs;
  }

  saveEpisodic(eventId: string, data: any) {
    const existing = this.state.episodic.find((e: any) => e[0] === eventId);
    if (!existing) {
      this.state.episodic.push([eventId, data]);
      this.persist();
    }
  }

  updatePattern(patternHash: string, increment: number) {
    let existing = this.state.pattern.find((p: any) => p[0] === patternHash);
    if (existing) {
      existing[1] += increment;
    } else {
      this.state.pattern.push([patternHash, increment]);
    }
    this.persist();
  }

  getClient(accountId: string) {
    const entry = this.state.client.find((c: any) => c[0] === accountId);
    return entry ? entry[1] : { riskTolerance: 'MEDIUM', maxBudgetFlex: 0.2 };
  }

  exportState() {
    return this.state;
  }
}

export const db = new LocalDB();
