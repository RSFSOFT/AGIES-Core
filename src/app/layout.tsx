import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { LayoutDashboard, Brain, Activity, Settings, MemoryStick, Globe, Terminal, Network } from 'lucide-react';
import Link from 'next/link';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AGIES | Autonomous Google Ads Intelligence',
  description: 'Production-grade multi-agent SaaS platform for Google Ads MCC management.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} min-h-screen bg-background font-sans text-foreground antialiased selection:bg-primary/30 flex`}>
        {/* Futuristic Background Blur Elements */}
        <div className="pointer-events-none fixed top-0 -left-1/4 w-1/2 h-1/2 bg-primary/10 blur-[150px] rounded-full z-[-1]" />
        <div className="pointer-events-none fixed bottom-0 -right-1/4 w-1/2 h-1/2 bg-accent/10 blur-[150px] rounded-full z-[-1]" />
        
        {/* Sidebar Navigation */}
        <aside className="w-64 border-r border-border/50 bg-card/30 backdrop-blur-md flex flex-col hidden md:flex">
          <div className="h-20 flex items-center px-6 border-b border-border/50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg tracking-wider">AGIES</span>
            </div>
          </div>
          <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-4 mb-2 mt-4">Command</div>
            <Link href="/admin" className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-400 transition-colors font-medium text-sm">
              <LayoutDashboard className="w-4 h-4" />
              Super Admin
            </Link>
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-4 mb-2 mt-6">Personas</div>
            <Link href="/agent" className="flex items-center gap-3 px-4 py-2 rounded-lg text-muted-foreground hover:bg-indigo-500/10 hover:text-indigo-400 transition-colors font-medium text-sm">
              <Brain className="w-4 h-4" />
              Agent Debugger
            </Link>
             <Link href="/customer" className="flex items-center gap-3 px-4 py-2 rounded-lg text-muted-foreground hover:bg-green-500/10 hover:text-green-400 transition-colors font-medium text-sm">
              <Globe className="w-4 h-4" />
              Customer Portal
            </Link>
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-4 mb-2 mt-6">Core Systems</div>
            <Link href="/backend" className="flex items-center gap-3 px-4 py-2 rounded-lg text-muted-foreground hover:bg-green-500/10 hover:text-green-500 transition-colors font-medium text-sm">
              <Terminal className="w-4 h-4" />
              Backend Logs
            </Link>
            <Link href="/memory" className="flex items-center gap-3 px-4 py-2 rounded-lg text-muted-foreground hover:bg-card/80 hover:text-foreground transition-colors font-medium text-sm">
              <MemoryStick className="w-4 h-4" />
              Memory System
            </Link>
            <Link href="/agents" className="flex items-center gap-3 px-4 py-2 rounded-lg text-muted-foreground hover:bg-card/80 hover:text-foreground transition-colors font-medium text-sm">
              <Network className="w-4 h-4" />
              Topology
            </Link>
            <Link href="/settings" className="flex items-center gap-3 px-4 py-2 rounded-lg text-muted-foreground hover:bg-card/80 hover:text-foreground transition-colors font-medium text-sm mt-4 border border-border/50">
              <Settings className="w-4 h-4" />
              Sandbox / Live
            </Link>
          </nav>
          <div className="p-6 border-t border-border/50">
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive-foreground">
              <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
              <span className="text-sm font-semibold">Live Mode Disabled</span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 h-screen overflow-y-auto">
          {children}
        </div>
      </body>
    </html>
  );
}
