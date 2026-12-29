import { Lock, RefreshCw, ShieldCheck } from 'lucide-react';
import { TabId } from '../types/dashboard';

interface TopNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  selectedDate: string;
  onChangeDate: (date: string) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  isAdmin: boolean;
  onOpenAdmin: () => void;
}

const TABS: TabId[] = ['SALES', 'DASHBOARD', 'MONTHLY', 'BIG SCREEN'];

export function TopNav({
  activeTab,
  onSelectTab,
  selectedDate,
  onChangeDate,
  onRefresh,
  isRefreshing,
  isAdmin,
  onOpenAdmin,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-cyan-500/15 bg-[#0b0f19]/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:flex-nowrap lg:gap-8 lg:px-8">
        {/* Left: Logo Area for SPARKS BPO */}
        <button
          type="button"
          onClick={() => onSelectTab('DASHBOARD')}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
        >
          <img
            src="/logo.png"
            alt="SPARKS BPO"
            className="h-9 w-auto object-contain rounded-md bg-white/95 p-0.5 shadow-[0_0_16px_rgba(14,165,233,0.3)]"
          />
          <span className="font-display text-xl font-extrabold tracking-wider text-white">
            SPARKS <span className="text-cyan-400">BPO</span>
          </span>
        </button>

        {/* Center: Navigation Tabs */}
        <nav
          aria-label="Primary navigation"
          className="order-3 flex w-full items-center justify-center gap-1.5 overflow-x-auto rounded-xl bg-[#131b2e]/75 backdrop-blur-md p-1 border border-slate-800/80 lg:order-2 lg:w-auto"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onSelectTab(tab)}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-bold tracking-wider transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-[0_0_20px_rgba(14,165,233,0.45)]'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </nav>

        {/* Right: Admin Login, Date Picker, Refresh */}
        <div className="order-2 flex items-center gap-2.5 shrink-0 lg:order-3">
          <button
            type="button"
            onClick={onOpenAdmin}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-bold tracking-wider transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              isAdmin
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                : 'border-cyan-500/35 bg-[#131b2e] text-cyan-200 hover:border-cyan-400/70 hover:bg-cyan-500/10'
            }`}
          >
            {isAdmin ? (
              <>
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                <span>ADMIN PANEL</span>
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5 text-cyan-400" />
                <span>ADMIN LOGIN</span>
              </>
            )}
          </button>

          <label className="sr-only" htmlFor="dashboard-date-picker">
            Select date
          </label>
          <input
            id="dashboard-date-picker"
            type="date"
            value={selectedDate}
            onChange={(e) => {
              if (e.target.value) onChangeDate(e.target.value);
            }}
            className="min-h-[40px] rounded-lg border border-slate-700/80 bg-[#131b2e] px-3 py-1.5 font-mono text-xs font-medium text-slate-100 tabular-nums transition-colors hover:border-cyan-500/50 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
          />

          <button
            type="button"
            onClick={onRefresh}
            aria-label="Refresh dashboard data"
            title="Refresh dashboard data"
            className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-lg border border-slate-700/80 bg-[#131b2e] text-cyan-300 transition-all hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 shrink-0"
          >
            <RefreshCw
              className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
