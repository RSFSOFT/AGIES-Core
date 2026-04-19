"use client";

import { useEffect, useState } from 'react';
import { Brain, Code, Stethoscope } from 'lucide-react';

export default function AgentDebugger() {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    const fetchLogs = async () => {
      const res = await fetch('/api/logs').then(r => r.json()).catch(()=>({ logs: []}));
      setLogs(res.logs || []);
    };
    fetchLogs();
    const interval = setInterval(fetchLogs, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8 pb-24 h-screen flex flex-col">
      <header className="mb-6 flex shrink-0 justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3 text-indigo-400">
            <Stethoscope className="w-8 h-8" />
            Agent Logic Debugger
          </h1>
          <p className="text-muted-foreground mt-2">Transparent inference streams forcing JSON format boundaries.</p>
        </div>
        <div className="bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded text-sm font-mono border border-indigo-500/20">
          LOGS: {logs.length}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {logs.map((log, i) => (
          <div key={i} className="glass-panel p-4 rounded-xl border-l-4 border-l-indigo-500 flex gap-6">
            <div className="w-48 shrink-0 border-r border-border/50 pr-4">
              <div className="text-sm font-bold text-indigo-400">{log.agent}</div>
              <div className="text-[10px] text-muted-foreground mt-1">{new Date(log.timestamp).toISOString()}</div>
              <div className="text-xs font-semibold mt-4 text-foreground/80">{log.actionContext}</div>
            </div>
            <div className="flex-1 overflow-x-auto bg-black/50 p-4 rounded border border-border/30">
              <pre className="text-[11px] text-emerald-400 font-mono">
                {JSON.stringify(log.payload, null, 2)}
              </pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
