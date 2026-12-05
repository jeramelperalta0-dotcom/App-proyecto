import { useRef, useState } from 'react';
import { BatteryCharging, Plus, Trash2 } from 'lucide-react';
import type { RegistroEnergia } from '../types';

interface EnergiaTabProps {
  registros: RegistroEnergia[];
  onAdd: (registro: Omit<RegistroEnergia, 'id'>) => void;
  onRemove: (id: number) => void;
  onNotify: (message: string, tone?: 'success' | 'info' | 'warning') => void;
}

export function EnergiaTab({
  registros,
  onAdd,
  onRemove,
  onNotify,
}: EnergiaTabProps) {
  const today = new Date().toISOString().split('T')[0];
  const [fecha, setFecha] = useState(today);
  const [asignatura, setAsignatura] = useState('Educación Física');
  const [perdidas, setPerdidas] = useState('');
  const [ganadas, setGanadas] = useState('');
  const [fuente, setFuente] = useState('Solar + Kiwix');
  const [nota, setNota] = useState('');
  const perdidasRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fecha || !asignatura.trim()) return;
    onAdd({
      fecha,
      asignatura: asignatura.trim(),
      perdidas: parseFloat(perdidas) || 0,
      ganadas: parseFloat(ganadas) || 0,
      fuente,
      nota: nota.trim(),
    });
    setPerdidas('');
    setGanadas('');
    setNota('');
    onNotify('Bitácora energética guardada', 'success');
  };

  return (
    <div className="rounded-2xl border border-slate-800/90 bg-[#0C121E]/90 p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-2 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-50">
            Bitácora «Prueba de Energía» y Horas Ganadas
          </h2>
          <p className="mt-0.5 text-sm text-slate-400">
            Registra interrupciones eléctricas, el respaldo usado (Solar / Manivela / Kiwix) y las horas salvadas.
          </p>
        </div>
        <span className="text-xs font-medium text-amber-300/90 whitespace-nowrap shrink-0">
          Registro cronológico
        </span>
      </div>

      {/* Formulario Bitácora */}
      <form
        onSubmit={handleSubmit}
        className="mt-5 grid grid-cols-1 gap-3.5 rounded-xl border border-slate-800/80 bg-[#070B12]/70 p-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        <div>
          <label
            htmlFor="en-fecha"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Fecha / Día *
          </label>
          <input
            id="en-fecha"
            type="date"
            required
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-[#0C121E] px-3.5 py-2.5 text-sm text-slate-100 focus:border-teal-400/70 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
          />
        </div>

        <div>
          <label
            htmlFor="en-asignatura"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Asignatura *
          </label>
          <input
            id="en-asignatura"
            type="text"
            required
            value={asignatura}
            onChange={(e) => setAsignatura(e.target.value)}
            placeholder="Ej. Educación Física"
            className="w-full rounded-xl border border-slate-800 bg-[#0C121E] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-teal-400/70 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
          />
        </div>

        <div>
          <label
            htmlFor="en-perdidas"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Hrs Perdidas *
          </label>
          <input
            ref={perdidasRef}
            id="en-perdidas"
            type="number"
            step="0.5"
            min="0"
            max="12"
            required
            value={perdidas}
            onChange={(e) => setPerdidas(e.target.value)}
            placeholder="Ej. 1.5"
            className="w-full rounded-xl border border-slate-800 bg-[#0C121E] px-3.5 py-2.5 font-mono-tabular text-sm text-slate-100 placeholder:text-slate-600 focus:border-teal-400/70 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
          />
        </div>

        <div>
          <label
            htmlFor="en-ganadas"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Hrs Ganadas *
          </label>
          <input
            id="en-ganadas"
            type="number"
            step="0.5"
            min="0"
            max="12"
            required
            value={ganadas}
            onChange={(e) => setGanadas(e.target.value)}
            placeholder="Ej. 2.0"
            className="w-full rounded-xl border border-slate-800 bg-[#0C121E] px-3.5 py-2.5 font-mono-tabular text-sm text-slate-100 placeholder:text-slate-600 focus:border-teal-400/70 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
          />
        </div>

        <div>
          <label
            htmlFor="en-fuente"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Fuente Utilizada
          </label>
          <select
            id="en-fuente"
            value={fuente}
            onChange={(e) => setFuente(e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-[#0C121E] px-3.5 py-2.5 text-sm text-slate-100 focus:border-teal-400/70 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
          >
            <option value="Solar + Kiwix">Panel Solar + Kiwix</option>
            <option value="Manivela + Kiwix">Manivela Manual + Kiwix</option>
            <option value="Solar + Manivela">Sistema Híbrido Completo</option>
            <option value="Solo Apagón">Sin respaldo (Diagnóstico)</option>
          </select>
        </div>

        <div className="sm:col-span-2 lg:col-span-4">
          <label
            htmlFor="en-nota"
            className="mb-1.5 block text-xs font-medium text-slate-400"
          >
            Observación rápida (opcional)
          </label>
          <input
            id="en-nota"
            type="text"
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            placeholder="Ej. Se usó Kinovea para analizar salto vertical sin internet"
            className="w-full rounded-xl border border-slate-800 bg-[#0C121E] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-teal-400/70 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap transition duration-150 hover:bg-amber-300 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <Plus className="h-4 w-4" strokeWidth={2.4} />
            <span>Guardar Bitácora</span>
          </button>
        </div>
      </form>

      {/* Tabla Bitácora */}
      {registros.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 py-12 text-center px-4">
          <BatteryCharging
            className="h-8 w-8 text-slate-600 mb-3"
            strokeWidth={1.6}
          />
          <p className="text-sm font-medium text-slate-300">
            No hay registros en la bitácora energética todavía
          </p>
          <p className="mt-1 text-xs text-slate-500 max-w-md">
            Documenta las horas de clase afectadas por apagones y las horas recuperadas con el sistema solar y Kiwix.
          </p>
          <button
            type="button"
            onClick={() => perdidasRef.current?.focus()}
            className="mt-4 rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 transition cursor-pointer"
          >
            Añadir primer registro
          </button>
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-800 text-xs font-medium text-slate-400">
                <th className="py-3 px-3">Fecha</th>
                <th className="py-3 px-3">Asignatura</th>
                <th className="py-3 px-3 text-right">Hrs Perdidas</th>
                <th className="py-3 px-3 text-right">Hrs Ganadas</th>
                <th className="py-3 px-3">Respaldo Usado</th>
                <th className="py-3 px-3">Observación</th>
                <th className="py-3 px-3 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-sm">
              {registros.map((reg) => (
                <tr
                  key={reg.id}
                  className="transition-colors hover:bg-slate-800/35"
                >
                  <td className="py-3 px-3 font-mono-tabular text-xs text-slate-300 whitespace-nowrap">
                    {reg.fecha}
                  </td>
                  <td className="py-3 px-3 font-semibold text-slate-100">
                    {reg.asignatura}
                  </td>
                  <td className="py-3 px-3 text-right font-mono-tabular font-semibold text-amber-300 whitespace-nowrap">
                    {reg.perdidas.toFixed(1)} hrs
                  </td>
                  <td className="py-3 px-3 text-right font-mono-tabular font-semibold text-sky-300 whitespace-nowrap">
                    {reg.ganadas.toFixed(1)} hrs
                  </td>
                  <td className="py-3 px-3 text-xs font-medium text-slate-300">
                    {reg.fuente}
                  </td>
                  <td className="py-3 px-3 text-xs text-slate-400 max-w-xs truncate">
                    {reg.nota || '—'}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        onRemove(reg.id);
                        onNotify('Registro de energía eliminado', 'info');
                      }}
                      aria-label={`Eliminar registro de ${reg.asignatura}`}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-400 transition hover:bg-rose-500/10 hover:text-rose-300 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Eliminar</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
