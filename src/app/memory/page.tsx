"use client";

import { useEffect, useState } from 'react';
import { MemoryStick, Database, BrainCog, Layers, Users } from 'lucide-react';

export default function MemoryDashboard() {
  const [memoryState, setMemoryState] = useState<any>({
    episodic: [], pattern: [], strategic: [], client: []
  });

  useEffect(() => {
    const fetchMemory = async () => {
      try {
        const res = await fetch('/api/memory');
        const data = await res.json();
        setMemoryState(data);
      } catch (e) {}
    };

    fetchMemory();
    const int = setInterval(fetchMemory, 5000);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="min-h-screen p-8 pb-24">
      <header className="border-b border-border/50 pb-6 mb-8">
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent flex items-center gap-3">
          <MemoryStick className="w-8 h-8 text-blue-500" />
          4-Layer Memory Intelligence
        </h1>
        <p className="text-muted-foreground mt-2">
          Real-time cross-account pattern tracking and strategic retention.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Episodic Memory */}
        <section className="glass-panel p-6 rounded-xl border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
          <h2 className="text-lg font-semibold flex items-center gap-2 mb-4 text-blue-400">
            <Database className="w-5 h-5" />
            🟦 Episodic Memory
          </h2>
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
            {memoryState.episodic.length === 0 && <span className="text-sm text-muted-foreground">No events recorded.</span>}
            {memoryState.episodic.map(([id, data]: any) => (
              <div key={id} className="p-3 bg-card/60 rounded-lg border border-border/50 text-xs">
                <span className="font-mono text-blue-400">{id.split('-')[0]}</span>: {JSON.stringify(data).substring(0, 100)}...
              </div>
            ))}
          </div>
        </section>

        {/* Pattern Memory */}
        <section className="glass-panel p-6 rounded-xl border border-yellow-500/20 shadow-[0_0_15px_rgba(234,179,8,0.1)]">
          <h2 className="text-lg font-semibold flex items-center gap-2 mb-4 text-yellow-400">
            <BrainCog className="w-5 h-5" />
            🟨 Pattern Memory
          </h2>
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
            {memoryState.pattern.length === 0 && <span className="text-sm text-muted-foreground">Awaiting pattern emergence.</span>}
             {memoryState.pattern.map(([id, count]: any) => (
              <div key={id} className="p-3 bg-card/60 rounded-lg border border-border/50 text-xs flex justify-between">
                <span className="text-muted-foreground">Pattern Hash {id}</span>
                <span className="font-semibold text-yellow-400">{count} matches</span>
              </div>
            ))}
          </div>
        </section>

        {/* Strategic Memory */}
        <section className="glass-panel p-6 rounded-xl border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
          <h2 className="text-lg font-semibold flex items-center gap-2 mb-4 text-emerald-400">
            <Layers className="w-5 h-5" />
            🟩 Strategic Memory
          </h2>
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
             {memoryState.strategic.length === 0 && <span className="text-sm text-muted-foreground">No strategies formulated.</span>}
          </div>
        </section>

         {/* Client Memory */}
         <section className="glass-panel p-6 rounded-xl border border-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.1)]">
          <h2 className="text-lg font-semibold flex items-center gap-2 mb-4 text-rose-400">
            <Users className="w-5 h-5" />
            🟥 Client Memory
          </h2>
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
            {memoryState.client.map(([id, data]: any) => (
              <div key={id} className="p-3 bg-card/60 rounded-lg border border-border/50 text-sm">
                <div className="flex justify-between font-semibold mb-1">
                  <span>{id}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] ${data.riskTolerance === 'HIGH' ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                    Risk: {data.riskTolerance}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground">Max Budget Flex: {(data.maxBudgetFlex * 100)}%</div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
