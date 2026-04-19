"use client";

import { Activity, BrainCircuit, ShieldAlert, Target, Box, Database, Gavel, Cog, RefreshCw } from 'lucide-react';

export default function AgentTopology() {
  return (
    <div className="min-h-screen p-8 pb-24">
      <header className="border-b border-border/50 pb-6 mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
          <BrainCircuit className="w-8 h-8 text-indigo-500" />
          Agent Topology Map
        </h1>
        <p className="text-muted-foreground mt-2">
          Strict deterministic JSON-bound inference orchestration array.
        </p>
      </header>

      <div className="flex flex-col gap-8 max-w-4xl mx-auto mt-12 relative">
        {/* Connection Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-border/30 -translate-x-1/2 z-0" />

        {/* 1. Detection */}
        <div className="relative z-10 flex gap-6 w-full items-center">
          <div className="flex-1 flex justify-end">
            <div className="text-right">
              <h3 className="font-bold text-lg text-primary">Event Detection</h3>
              <p className="text-sm text-muted-foreground">Polling & webhooks parsing</p>
            </div>
          </div>
          <div className="w-16 h-16 rounded-full bg-card border-4 border-primary flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            <Activity className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <div className="bg-card/50 px-4 py-2 rounded-lg border border-border/50 inline-block text-xs font-mono text-muted-foreground">
              {'{'} type: "CPC_SPIKE", value: 1.45 {'}'}
            </div>
          </div>
        </div>

        {/* 2. Intelligence */}
        <div className="relative z-10 flex gap-6 w-full items-center">
          <div className="flex-1 flex justify-end">
             <div className="bg-card/50 px-4 py-2 rounded-lg border border-border/50 inline-block text-xs font-mono text-muted-foreground text-right">
              {'{'} patternMatch: 0.85, confidence: 0.92 {'}'}
            </div>
          </div>
          <div className="w-16 h-16 rounded-full bg-card border-4 border-blue-400 flex items-center justify-center shrink-0">
            <Database className="w-6 h-6 text-blue-400" />
          </div>
          <div className="flex-1">
            <div>
              <h3 className="font-bold text-lg text-blue-400">Intelligence Analyst</h3>
              <p className="text-sm text-muted-foreground">Cross-querying 4-layer memory</p>
            </div>
          </div>
        </div>

        {/* 3. Decision */}
        <div className="relative z-10 flex gap-6 w-full items-center">
          <div className="flex-1 flex justify-end">
            <div className="text-right">
              <h3 className="font-bold text-lg text-accent">Decision Engine</h3>
              <p className="text-sm text-muted-foreground">Mapping insights to optimization paths</p>
            </div>
          </div>
          <div className="w-16 h-16 rounded-full bg-card border-4 border-accent flex items-center justify-center shrink-0">
            <Target className="w-6 h-6 text-accent" />
          </div>
          <div className="flex-1">
            <div className="bg-card/50 px-4 py-2 rounded-lg border border-border/50 inline-block text-xs font-mono text-muted-foreground">
              {'{'} action: "FIX", target: "maxCpc" {'}'}
            </div>
          </div>
        </div>

        {/* 4. Forecast */}
        <div className="relative z-10 flex gap-6 w-full items-center">
          <div className="flex-1 flex justify-end">
             <div className="bg-card/50 px-4 py-2 rounded-lg border border-border/50 inline-block text-xs font-mono text-muted-foreground text-right">
              {'{'} riskLevel: "LOW", impact: -450 {'}'}
            </div>
          </div>
          <div className="w-16 h-16 rounded-full bg-card border-4 border-yellow-500 flex items-center justify-center shrink-0">
            <RefreshCw className="w-6 h-6 text-yellow-500" />
          </div>
          <div className="flex-1">
            <div>
              <h3 className="font-bold text-lg text-yellow-500">Forecasting Engine</h3>
              <p className="text-sm text-muted-foreground">Simulating monetary & conversion impact</p>
            </div>
          </div>
        </div>

        {/* 5. Safety Governor */}
        <div className="relative z-10 flex gap-6 w-full items-center">
          <div className="flex-1 flex justify-end">
            <div className="text-right">
              <h3 className="font-bold text-lg text-destructive">Safety Governor</h3>
              <p className="text-sm text-muted-foreground text-destructive-foreground/70">Highest Override Authority</p>
            </div>
          </div>
          <div className="w-16 h-16 rounded-full bg-card border-4 border-destructive flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(239,68,68,0.4)]">
            <ShieldAlert className="w-6 h-6 text-destructive" />
          </div>
          <div className="flex-1">
            <div className="bg-destructive/10 px-4 py-2 rounded-lg border border-destructive/30 inline-block text-xs font-mono text-destructive">
              {'{'} approved: true, sandboxOnly: true {'}'}
            </div>
          </div>
        </div>

         {/* 6. Execution */}
         <div className="relative z-10 flex gap-6 w-full items-center">
          <div className="flex-1 flex justify-end">
              {/* Spacer */}
          </div>
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-4 border-emerald-500 flex items-center justify-center shrink-0 shadow-[0_0_25px_rgba(16,185,129,0.3)]">
            <Cog className="w-6 h-6 text-emerald-500 animate-[spin_4s_linear_infinite]" />
          </div>
          <div className="flex-1">
            <div>
              <h3 className="font-bold text-lg text-emerald-500">Execution Engine</h3>
              <p className="text-sm text-muted-foreground">Dispatching simulated/live mutations</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
