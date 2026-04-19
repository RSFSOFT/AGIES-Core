"use client";

import { ShieldCheck, TrendingUp, DollarSign, BarChart2 } from 'lucide-react';

export default function CustomerDashboard() {
  return (
    <div className="p-8 pb-24 text-foreground bg-white dark:bg-card h-screen">
      <header className="mb-8 border-b pb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Example Brand Client Portal</h1>
          <p className="text-gray-500 text-sm">Account: ACCT-101</p>
        </div>
        <div className="flex items-center gap-2 bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400 px-3 py-1 rounded-full text-xs font-bold border border-green-200 dark:border-green-500/20">
          <ShieldCheck className="w-4 h-4" /> AI Autopilot Active
        </div>
      </header>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="border p-6 rounded-xl shadow-sm">
          <div className="text-sm text-gray-500 font-medium">Monthly Ad Spend</div>
          <div className="text-3xl font-bold mt-2">$14,250.00</div>
        </div>
        <div className="border p-6 rounded-xl shadow-sm">
          <div className="text-sm text-gray-500 font-medium">Est. ROAS</div>
          <div className="text-3xl font-bold mt-2 text-green-500 flex items-center gap-2"><TrendingUp className="w-6 h-6"/> 3.4x</div>
        </div>
        <div className="border p-6 rounded-xl shadow-sm bg-gray-50 dark:bg-background">
          <div className="text-sm text-gray-500 font-medium">Risk Tolerance Setting</div>
          <div className="text-lg font-bold mt-2 text-blue-500">LOW</div>
        </div>
      </div>

      <h2 className="text-lg font-bold mb-4">Recent AI Optimizations</h2>
      <div className="border rounded-xl divide-y">
        <div className="p-4 flex gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0"><BarChart2 className="w-5 h-5"/></div>
          <div>
            <div className="font-semibold text-sm">Applied CPC Cap to 'Summer Sale'</div>
            <div className="text-xs text-gray-500 mt-1">Detected systemic cost spike. Capped bids to protect daily budget.</div>
          </div>
        </div>
         <div className="p-4 flex gap-4">
          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0"><DollarSign className="w-5 h-5"/></div>
          <div>
            <div className="font-semibold text-sm">Audited Billing Discrepancy</div>
            <div className="text-xs text-gray-500 mt-1">Routine logic check flagged budget anomaly. Reallocated funds securely.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
