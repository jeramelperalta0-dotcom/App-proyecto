import type { AppMeta } from '../types';

interface MetaBarProps {
  meta: AppMeta;
  onChangeMeta: (field: keyof AppMeta, value: string) => void;
}

export function MetaBar({ meta, onChangeMeta }: MetaBarProps) {
  return (
    <section aria-label="Identificación del equipo y aula" className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 text-balance">
            Registro de Datos STEAM
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Plataforma estudiantil de registro manual y exportación directa a Google Drive.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400 whitespace-nowrap shrink-0">
          <span>STEAM</span>
          <span aria-hidden="true">·</span>
          <span>5to Secundaria</span>
          <span aria-hidden="true">·</span>
          <span className="text-teal-300/90">Modo Offline Local</span>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800/90 bg-[#0C121E]/90 p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="meta-centro"
              className="mb-1.5 block text-xs font-medium text-slate-400"
            >
              Centro Educativo
            </label>
            <input
              id="meta-centro"
              type="text"
              value={meta.centro}
              onChange={(e) => onChangeMeta('centro', e.target.value)}
              placeholder="Ej. Liceo Técnico Jarabacoa"
              className="w-full rounded-xl border border-slate-800 bg-[#070B12] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition focus:border-teal-400/70 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
            />
          </div>

          <div>
            <label
              htmlFor="meta-aula"
              className="mb-1.5 block text-xs font-medium text-slate-400"
            >
              Aula / Grado Investigado
            </label>
            <input
              id="meta-aula"
              type="text"
              value={meta.aula}
              onChange={(e) => onChangeMeta('aula', e.target.value)}
              placeholder="Ej. 5to A - Secundaria"
              className="w-full rounded-xl border border-slate-800 bg-[#070B12] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition focus:border-teal-400/70 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
            />
          </div>

          <div>
            <label
              htmlFor="meta-equipo"
              className="mb-1.5 block text-xs font-medium text-slate-400"
            >
              Equipo Responsable
            </label>
            <input
              id="meta-equipo"
              type="text"
              value={meta.equipo}
              onChange={(e) => onChangeMeta('equipo', e.target.value)}
              placeholder="Ej. Grupo 1 - Los Resilientes"
              className="w-full rounded-xl border border-slate-800 bg-[#070B12] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition focus:border-teal-400/70 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
