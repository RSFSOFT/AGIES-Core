"use client";

import { useEffect, useState } from 'react';
import { 
  Activity, BrainCircuit, ShieldAlert, Target, 
  TrendingDown, TrendingUp, Zap, Box, Server, CheckCircle2, AlertTriangle, Play
} from 'lucide-react';

export default function Dashboard() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ activeEvents: 0, decisions: 0 });

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await fetch('/api/logs');
        const data = await res.json();
        if (data.logs) {
          setLogs(data.logs);
          setStats({
            activeEvents: data.logs.filter((l: any) => l.agent === 'EventDetection').length,
            decisions: data.logs.filter((l: any) => l.agent === 'DecisionEngine').length
          });
        }
      } catch (e) {}
    };

    fetchLogs();
    const int = setInterval(fetchLogs, 2000);
    return () => clearInterval(int);
  }, []);

  const triggerEvent = async (type: string) => {
    setLoading(true);
    await fetch('/api/trigger', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        type, 
        accountId: 'ACCT-101', 
        campaignId: 'CAMP-999' 
      })
    });
    setLoading(false);
  };

  return (
    <div className="min-h-screen p-8 text-foreground pb-24">
      {/* Header Section */}
      <header className="flex items-center justify-between border-b border-border/50 pb-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            AGIES Command Center
          </h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2 text-sm">
            Autonomous Google Ads Intelligence & Execution System
            <span className="inline-flex items-center rounded-full bg-blue-500/10 px-2 py-0.5 text-xs font-medium text-blue-500 ring-1 ring-inset ring-blue-500/20">
              v1.0.0
            </span>
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="flex gap-2 bg-card border border-border/50 rounded-lg p-1">
            <button 
              onClick={() => triggerEvent('CPC_SPIKE')}
              disabled={loading}
              className="px-3 py-1.5 text-xs font-semibold rounded bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 transition-colors disabled:opacity-50"
            >
              + CPC Spike
            </button>
            <button 
              onClick={() => triggerEvent('BUDGET_DROP')}
              disabled={loading}
              className="px-3 py-1.5 text-xs font-semibold rounded bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20 transition-colors disabled:opacity-50"
            >
              + Budget Drop
            </button>
            <button 
              onClick={async () => {
                setLoading(true);
                await fetch('/api/simulate', { method: 'POST', body: JSON.stringify({ days: 30, accounts: 1000 }) });
                setLoading(false);
              }}
              disabled={loading}
              className="px-3 py-1.5 text-xs font-bold rounded bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-colors disabled:opacity-50 flex items-center gap-1"
            >
              🚀 Run 30-Day Sandbox (1000 Accounts)
            </button>
          </div>
          <div className="flex items-center gap-2 glass-panel px-4 py-2 rounded-lg">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-[pulse_2s_ease-in-out_infinite]" />
            <span className="text-sm font-medium text-emerald-500 tracking-wide">SYSTEM ACTIVE</span>
          </div>
        </div>
      </header>

      <main className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Column: System Status & Agents */}
        <div className="space-y-6">
          <section className="glass-panel rounded-xl p-6">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <BrainCircuit className="w-5 h-5 text-accent" />
              Dual Engine Status
            </h2>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-card/50 border border-border/50 flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-sm text-foreground">Architect Brain</h3>
                  <p className="text-xs text-muted-foreground">Strategy & Validation</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              </div>
              <div className="p-4 rounded-lg bg-card/50 border border-border/50 flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-sm text-foreground">Builder Engine</h3>
                  <p className="text-xs text-muted-foreground">Implementation</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              </div>
            </div>
          </section>

          <section className="glass-panel rounded-xl p-6">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <Server className="w-5 h-5 text-primary" />
              Agent Topology
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {['Detection', 'Intelligence', 'Decision', 'Forecast'].map((name) => {
                const isActive = logs.some(l => l.agent.includes(name));
                return (
                  <div key={name} className="p-3 rounded-lg bg-card/40 border border-border/40">
                    <div className="text-xs font-medium text-muted-foreground">{name}</div>
                    <div className={`text-sm font-semibold mt-1 flex items-center gap-1 ${isActive ? 'text-emerald-500' : 'text-muted-foreground'}`}>
                      {isActive && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />}
                      {isActive ? 'Active' : 'Standby'}
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-4 p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-start gap-4">
              <ShieldAlert className="w-6 h-6 text-destructive shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-destructive">Safety Governor</h3>
                <p className="text-xs text-destructive-foreground/70 mt-1">
                  Monitoring all forecasts. Sandbox bounds strictly enforced.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Middle & Right: Intelligence Feed & Metrics */}
        <div className="xl:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-panel rounded-xl p-6 border-l-4 border-l-primary flex gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Box className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Accounts</div>
                <div className="text-2xl font-bold mt-1">1,248</div>
              </div>
            </div>
            <div className="glass-panel rounded-xl p-6 border-l-4 border-l-emerald-500 flex gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                <Activity className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Anomalies Detected</div>
                <div className="text-2xl font-bold mt-1">{stats.activeEvents}</div>
              </div>
            </div>
            <div className="glass-panel rounded-xl p-6 border-l-4 border-l-accent flex gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <Target className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Decisions Taken</div>
                <div className="text-2xl font-bold mt-1">{stats.decisions}</div>
              </div>
            </div>
          </div>

          {/* Event Stream */}
          <section className="glass-panel rounded-xl p-6 h-[400px] flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                Live Execution Stream
              </h2>
              <span className="text-xs bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-md font-medium border border-emerald-500/20 flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Connected
              </span>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2 space-y-3">
              {logs.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
                  <Activity className="w-8 h-8 mb-2 opacity-50" />
                  <p>Awaiting System Events...</p>
                </div>
              ) : (
                logs.map((log, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-card/60 border border-border/50 hover:bg-card/80 transition-colors">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-primary px-2 py-0.5 rounded-full bg-primary/10">
                        {log.agent}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold">{log.actionContext}</h3>
                    <pre className="text-[10px] text-muted-foreground mt-2 p-2 rounded bg-black/50 overflow-x-auto">
                      {JSON.stringify(log.payload, null, 2)}
                    </pre>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
