import type { SteamAppData } from '../types';

interface KpiStripProps {
  data: SteamAppData;
}

export function KpiStrip({ data }: KpiStripProps) {
  const totalEq = data.censo.length;
  const danadosEq = data.censo.filter((e) => e.estado === 'Dañado').length;
  const recuperablesEq = data.censo.filter((e) => e.recuperable === 'Sí').length;
  const totalPerdidas = data.energia.reduce((acc, r) => acc + r.perdidas, 0);
  const totalGanadas = data.energia.reduce((acc, r) => acc + r.ganadas, 0);

  const damagedRatio = totalEq > 0 ? Math.min(100, Math.round((danadosEq / totalEq) * 100)) : 0;
  const recoveryRatio =
    danadosEq > 0
      ? Math.min(100, Math.round((recuperablesEq / danadosEq) * 100))
      : recuperablesEq > 0
      ? 100
      : 0;
  const totalHours = totalPerdidas + totalGanadas;
  const savedRatio =
    totalHours > 0 ? Math.min(100, Math.round((totalGanadas / totalHours) * 100)) : 0;

  return (
    <section aria-label="Indicadores en tiempo real" className="mx-auto max-w-6xl px-4 pt-5 sm:px-6">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {/* KPI 1 */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0C121E]/90 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
            <span className="font-medium">Equipos Auditados</span>
            <span className="text-slate-500">Censo</span>
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-slate-50">
              {totalEq}
            </span>
            <span className="font-mono-tabular text-xs font-medium text-rose-400">
              {danadosEq} dañados
            </span>
          </div>
          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full bg-rose-400/80 transition-all duration-300"
              style={{ width: `${damagedRatio}%` }}
            />
          </div>
        </div>

        {/* KPI 2 */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0C121E]/90 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
            <span className="font-medium">Recuperables</span>
            <span className="text-slate-500">Pasantía</span>
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-teal-300">
              {recuperablesEq}
            </span>
            <span className="text-xs text-slate-400">equipos</span>
          </div>
          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full bg-teal-400 transition-all duration-300"
              style={{ width: `${recoveryRatio}%` }}
            />
          </div>
        </div>

        {/* KPI 3 */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0C121E]/90 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
            <span className="font-medium">Horas Perdidas</span>
            <span className="text-slate-500">Apagones</span>
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-amber-300">
              {totalPerdidas.toFixed(1)}
            </span>
            <span className="text-xs text-slate-400">hrs/sem</span>
          </div>
          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full bg-amber-400/80 transition-all duration-300"
              style={{ width: `${totalHours > 0 ? 100 - savedRatio : 0}%` }}
            />
          </div>
        </div>

        {/* KPI 4 */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0C121E]/90 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
            <span className="font-medium">Horas Ganadas</span>
            <span className="text-slate-500">Kiwix · Solar</span>
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-sky-300">
              {totalGanadas.toFixed(1)}
            </span>
            <span className="text-xs text-slate-400">hrs salvadas</span>
          </div>
          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full bg-sky-400 transition-all duration-300"
              style={{ width: `${savedRatio}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
