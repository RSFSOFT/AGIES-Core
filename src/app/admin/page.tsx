"use client";

import { useEffect, useState } from 'react';
import { Activity, ShieldCheck, Database, ToggleRight, Lock, Unlock, Play } from 'lucide-react';

export default function AdminDashboard() {
  const [sandboxMode, setSandboxMode] = useState(true);
  const [stats, setStats] = useState({ clients: 0, events: 0 });

  useEffect(() => {
    const loadState = async () => {
      const settings = await fetch('/api/settings').then(res => res.json()).catch(() => ({}));
      if (settings?.settings) setSandboxMode(settings.settings.sandboxMode);
      
      const memory = await fetch('/api/memory').then(res => res.json()).catch(() => ({ client: [], episodic: [] }));
      setStats({
        clients: memory.client?.length || 0,
        events: memory.episodic?.length || 0
      });
    };
    loadState();
    const interval = setInterval(loadState, 5000);
    return () => clearInterval(interval);
  }, []);

  const toggleSandbox = async () => {
    await fetch('/api/settings', { method: 'POST', body: JSON.stringify({ sandboxMode: !sandboxMode }) });
    setSandboxMode(!sandboxMode);
  };

  const triggerSimulation = async () => {
    await fetch('/api/simulate', { method: 'POST', body: JSON.stringify({ days: 1, accounts: 10 }) });
  };

  return (
    <div className="p-8 pb-24 text-foreground">
      <header className="mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
          Super Admin Global Control
        </h1>
        <p className="text-muted-foreground mt-2">Global oversight of all MCC operations and safety bounds.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="glass-panel p-6 rounded-xl border-t-4 border-emerald-500">
          <div className="text-sm text-muted-foreground font-medium">Platform Mode</div>
          <div className={`text-2xl font-bold mt-2 flex items-center gap-2 ${sandboxMode ? 'text-emerald-500' : 'text-rose-500'}`}>
            {sandboxMode ? <><Lock className="w-5 h-5"/> MOCKED</> : <><Unlock className="w-5 h-5"/> LIVE</>}
          </div>
        </div>
        <div className="glass-panel p-6 rounded-xl border-t-4 border-blue-500">
          <div className="text-sm text-muted-foreground font-medium">Mapped Accounts</div>
          <div className="text-2xl font-bold mt-2 text-blue-400">{stats.clients}</div>
        </div>
        <div className="glass-panel p-6 rounded-xl border-t-4 border-purple-500">
          <div className="text-sm text-muted-foreground font-medium">Episodic Events Processed</div>
          <div className="text-2xl font-bold mt-2 text-purple-400">{stats.events}</div>
        </div>
        <div className="glass-panel p-6 rounded-xl border-t-4 border-yellow-500 flex flex-col justify-center gap-2">
           <button onClick={triggerSimulation} className="bg-primary/20 text-primary py-2 rounded font-bold text-sm w-full hover:bg-primary/30 flex items-center justify-center gap-2">
            <Play className="w-4 h-4"/> Run Micro-Simulation
           </button>
           <button onClick={toggleSandbox} className="bg-card text-foreground border border-border py-2 rounded font-bold text-sm w-full hover:bg-muted">
            Toggle Sandbox/Live
           </button>
        </div>
      </div>
    </div>
  );
}
