import { Download, Zap } from 'lucide-react';
import type { TabId } from '../types';

interface TopBarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onExportCsv: () => void;
}

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'censo', label: '1. Censo de Chatarra' },
  { id: 'energia', label: '2. Energía y Horas' },
  { id: 'encuesta', label: '3. Encuesta Profes' },
  { id: 'drive', label: '4. Exportar Drive' },
];

export function TopBar({ activeTab, onSelectTab, onExportCsv }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#070B12]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Brand Title (single line, no clutter) */}
        <button
          type="button"
          onClick={() => onSelectTab('censo')}
          className="flex shrink-0 items-center gap-2.5 text-left whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded-lg cursor-pointer"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-teal-400/30 bg-teal-400/10 text-teal-300">
            <Zap className="h-4 w-4" strokeWidth={2.2} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-slate-50">
            Aulas Resilientes
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Instrumentos de registro"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded ${
                  isActive
                    ? 'text-teal-300'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-gradient-to-r from-teal-400 to-sky-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onExportCsv}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 transition duration-150 hover:bg-teal-300 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B12]"
          >
            <Download className="h-4 w-4" strokeWidth={2.2} />
            <span>Generar CSV Drive</span>
          </button>
        </div>
      </div>

      {/* Mobile navigation strip */}
      <nav
        aria-label="Instrumentos móviles"
        className="flex md:hidden items-center gap-1 overflow-x-auto border-t border-slate-800/70 px-4 py-2"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-teal-400/15 text-teal-300 border border-teal-400/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
