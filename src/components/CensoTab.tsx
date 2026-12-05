import { useRef, useState } from 'react';
import { Laptop, Plus, Search, Trash2 } from 'lucide-react';
import type {
  EquipoCenso,
  EstadoEquipo,
  RecuperableOption,
} from '../types';

interface CensoTabProps {
  equipos: EquipoCenso[];
  onAdd: (equipo: Omit<EquipoCenso, 'id'>) => void;
  onRemove: (id: number) => void;
  onNotify: (message: string, tone?: 'success' | 'info' | 'warning') => void;
}

type StatusFilter = 'todos' | 'Dañado' | 'Funciona';

export function CensoTab({
  equipos,
  onAdd,
  onRemove,
  onNotify,
}: CensoTabProps) {
  const [codigo, setCodigo] = useState('');
  const [estado, setEstado] = useState<EstadoEquipo>('Dañado');
  const [falla, setFalla] = useState('Batería / Cargador');
  const [recuperable, setRecuperable] = useState<RecuperableOption>('Sí');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('todos');
  const codeInputRef = useRef<HTMLInputElement>(null);

  const handleEstadoChange = (nextEstado: EstadoEquipo) => {
    setEstado(nextEstado);
    if (nextEstado === 'Funciona') {
      setFalla('Ninguna');
      setRecuperable('Ya operativo');
    } else {
      if (falla === 'Ninguna') setFalla('Batería / Cargador');
      if (recuperable === 'Ya operativo') setRecuperable('Sí');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = codigo.trim();
    if (!trimmed) return;
    onAdd({
      codigo: trimmed,
      estado,
      falla,
      recuperable,
    });
    setCodigo('');
    codeInputRef.current?.focus();
    onNotify(`Equipo "${trimmed}" registrado en el censo`, 'success');
  };

  const filtered = equipos.filter((eq) => {
    const matchesStatus = filter === 'todos' || eq.estado === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      eq.codigo.toLowerCase().includes(q) ||
      eq.falla.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="rounded-2xl border border-slate-800/90 bg-[#0C121E]/90 p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-2 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-50">
            Apéndice A: Ficha «Censo de Chatarra»
          </h2>
          <p className="mt-0.5 text-sm text-slate-400">
            Registra cada computadora portátil o tableta del aula y su estado técnico.
          </p>
        </div>
        <span className="text-xs font-medium text-teal-300/90 whitespace-nowrap shrink-0">
          Guardado automático local
        </span>
      </div>

      {/* Formulario simplificado */}
      <form
        onSubmit={handleSubmit}
        className="mt-5 grid grid-cols-1 gap-3.5 rounded-xl border border-slate-800/80 bg-[#070B12]/70 p-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        <div>
          <label
            htmlFor="eq-codigo"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Código / Serie *
          </label>
          <input
            ref={codeInputRef}
            id="eq-codigo"
            type="text"
            required
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            placeholder="Ej. MINERD-482"
            className="w-full rounded-xl border border-slate-800 bg-[#0C121E] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-teal-400/70 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
          />
        </div>

        <div>
          <label
            htmlFor="eq-estado"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Estado General *
          </label>
          <select
            id="eq-estado"
            value={estado}
            onChange={(e) => handleEstadoChange(e.target.value as EstadoEquipo)}
            className="w-full rounded-xl border border-slate-800 bg-[#0C121E] px-3.5 py-2.5 text-sm text-slate-100 focus:border-teal-400/70 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
          >
            <option value="Dañado">Dañado / Inoperativo</option>
            <option value="Funciona">Funciona bien</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="eq-falla"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Falla Principal
          </label>
          <select
            id="eq-falla"
            value={falla}
            onChange={(e) => setFalla(e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-[#0C121E] px-3.5 py-2.5 text-sm text-slate-100 focus:border-teal-400/70 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
          >
            <option value="Batería / Cargador">Batería / Cargador</option>
            <option value="Pantalla">Pantalla rota / sin imagen</option>
            <option value="Teclado / Botón">Teclado / Botón encendido</option>
            <option value="Sistema lento">Sistema lento / Software</option>
            <option value="Ninguna">Ninguna (Operativo)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="eq-recuperable"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            ¿Recuperable?
          </label>
          <select
            id="eq-recuperable"
            value={recuperable}
            onChange={(e) =>
              setRecuperable(e.target.value as RecuperableOption)
            }
            className="w-full rounded-xl border border-slate-800 bg-[#0C121E] px-3.5 py-2.5 text-sm text-slate-100 focus:border-teal-400/70 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
          >
            <option value="Sí">Sí, recuperable</option>
            <option value="No">No recuperable</option>
            <option value="Ya operativo">Ya funciona</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-400 px-4 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap transition duration-150 hover:bg-teal-300 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            <Plus className="h-4 w-4" strokeWidth={2.4} />
            <span>Registrar Equipo</span>
          </button>
        </div>
      </form>

      {/* Filtros y búsqueda cuando hay registros */}
      {equipos.length > 0 && (
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-xs w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por código o falla..."
              className="w-full rounded-xl border border-slate-800 bg-[#070B12] pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-200 placeholder:text-slate-600 focus:border-teal-400/70 focus:outline-none"
            />
          </div>

          <div
            role="group"
            aria-label="Filtrar por estado"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-[#070B12] p-1 self-start"
          >
            {(['todos', 'Dañado', 'Funciona'] as StatusFilter[]).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFilter(opt)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  filter === opt
                    ? 'bg-slate-800 text-teal-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {opt === 'todos'
                  ? `Todos (${equipos.length})`
                  : opt === 'Dañado'
                  ? 'Dañados'
                  : 'Operativos'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Tabla de Equipos */}
      {equipos.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 py-12 text-center px-4">
          <Laptop className="h-8 w-8 text-slate-600 mb-3" strokeWidth={1.6} />
          <p className="text-sm font-medium text-slate-300">
            Aún no hay equipos registrados en el censo
          </p>
          <p className="mt-1 text-xs text-slate-500 max-w-md">
            Ingresa el código o serie del primer dispositivo arriba para iniciar el inventario técnico del aula.
          </p>
          <button
            type="button"
            onClick={() => codeInputRef.current?.focus()}
            className="mt-4 rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 transition cursor-pointer"
          >
            Registrar primer equipo
          </button>
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-800 text-xs font-medium text-slate-400">
                <th className="py-3 px-3">#</th>
                <th className="py-3 px-3">Código / Serie</th>
                <th className="py-3 px-3">Estado</th>
                <th className="py-3 px-3">Falla Detectada</th>
                <th className="py-3 px-3">¿Recuperable?</th>
                <th className="py-3 px-3 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-8 text-center text-xs text-slate-500"
                  >
                    Ningún equipo coincide con el filtro actual.
                  </td>
                </tr>
              ) : (
                filtered.map((eq, index) => (
                  <tr
                    key={eq.id}
                    className="transition-colors hover:bg-slate-800/35"
                  >
                    <td className="py-3 px-3 font-mono-tabular text-xs text-slate-500">
                      {String(index + 1).padStart(2, '0')}
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-100">
                      {eq.codigo}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`text-xs font-semibold ${
                          eq.estado === 'Funciona'
                            ? 'text-emerald-400'
                            : 'text-rose-400'
                        }`}
                      >
                        {eq.estado === 'Funciona' ? 'Operativo' : 'Dañado'}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-300">{eq.falla}</td>
                    <td className="py-3 px-3 text-slate-300">
                      {eq.recuperable}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          onRemove(eq.id);
                          onNotify('Equipo eliminado del registro', 'info');
                        }}
                        aria-label={`Eliminar ${eq.codigo}`}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-400 transition hover:bg-rose-500/10 hover:text-rose-300 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Eliminar</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
