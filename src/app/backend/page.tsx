"use client";

import { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';

export default function BackendLogStream() {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    const fetchLogs = async () => {
      const res = await fetch('/api/logs').then(r => r.json()).catch(()=>({ logs: []}));
      setLogs(res.logs || []);
    };
    fetchLogs();
    const interval = setInterval(fetchLogs, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black text-green-500 font-mono h-screen p-4 flex flex-col">
      <header className="flex items-center gap-3 border-b border-green-500/30 pb-4 mb-4 shrink-0">
        <Terminal className="w-6 h-6" />
        <div>
          <h1 className="text-xl font-bold">BACKEND // INFRASTRUCTURE IO STREAM</h1>
          <p className="text-xs text-green-500/70">Connecting POSTGRES, CLICKHOUSE, REDIS, QDRANT...</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto space-y-1 text-[11px]">
        {logs.map((log, i) => (
          <div key={i} className="opacity-80 hover:opacity-100 flex gap-4">
            <span className="text-green-500/50">[{new Date(log.timestamp).toISOString()}]</span>
            <span className="text-blue-400">[{log.agent}]</span>
            <span className="text-yellow-200">{log.actionContext}</span>
            <span className="truncate text-green-600">{JSON.stringify(log.payload)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
