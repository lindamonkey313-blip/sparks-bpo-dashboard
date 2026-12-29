import { useEffect, useState } from 'react';
import { Minimize2 } from 'lucide-react';
import { AgentDisplayData } from '../types/dashboard';
import { formatDecimalCount, roundSales } from '../utils/csvParser';
import { formatEasternTime } from '../utils/timezone';
import { AgentCard } from './AgentCard';

interface BigScreenViewProps {
  agents: AgentDisplayData[];
  selectedDate: string;
  onExit: () => void;
}

export function BigScreenView({
  agents,
  selectedDate,
  onExit,
}: BigScreenViewProps) {
  const [clockText, setClockText] = useState(() =>
    formatEasternTime(new Date())
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClockText(formatEasternTime(new Date()));
    }, 1000);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onExit();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onExit]);

  const totalLeads = agents.reduce((sum, agent) => sum + Number(agent.leads || 0), 0);
  const rawTotalSales = agents.reduce((sum, agent) => sum + Number(agent.sales || 0), 0);
  const totals = {
    leads: roundSales(totalLeads),
    sales: roundSales(rawTotalSales),
  };

  return (
    <div className="min-h-screen px-6 py-6 sm:px-10 sm:py-8">
      {/* Minimal TV Display Strip (Navbar Hidden) */}
      <div className="mx-auto mb-7 flex max-w-[1600px] flex-wrap items-center justify-between gap-4 border-b border-cyan-500/20 pb-5">
        <div className="flex items-center gap-4">
          <img
            src="/logo.png"
            alt="SPARKS BPO"
            className="h-11 w-auto object-contain rounded-md bg-white/95 p-0.5 shadow-[0_0_20px_rgba(14,165,233,0.35)]"
          />
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-wider text-white sm:text-3xl">
              SPARKS <span className="text-cyan-400">BPO</span>
            </h1>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
              Live Floor Board · {selectedDate}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 sm:gap-10">
          <div className="flex items-baseline gap-6">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                TEAM LEADS
              </span>
              <span className="font-mono text-3xl font-bold tabular-nums text-white">
                {formatDecimalCount(totals.leads)}
              </span>
            </div>
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                TEAM SALES
              </span>
              <span className="font-mono text-3xl font-bold tabular-nums text-emerald-400">
                {formatDecimalCount(totals.sales)}
              </span>
            </div>
          </div>

          <div className="hidden md:block text-right">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              EASTERN TIME
            </span>
            <span className="font-mono text-xl font-semibold tabular-nums text-cyan-300">
              {clockText}
            </span>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700/80 bg-[#131b2e]/75 backdrop-blur-md px-3.5 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-cyan-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap shrink-0"
          >
            <Minimize2 className="h-3.5 w-3.5 text-cyan-400" />
            <span>Exit Big Screen</span>
          </button>
        </div>
      </div>

      {/* 4-Column TV Display Grid */}
      {agents.length === 0 ? (
        <div className="mx-auto max-w-[1600px] rounded-2xl border border-cyan-500/20 bg-[#131b2e]/75 backdrop-blur-md px-8 py-16 text-center text-slate-400">
          Connect a Google Sheet CSV URL to display live agent scores.
        </div>
      ) : (
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent) => (
            <AgentCard key={agent.agentKey} agent={agent} isTvMode />
          ))}
        </div>
      )}
    </div>
  );
}
