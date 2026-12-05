import { useRef, useState } from 'react';
import { ClipboardCheck, Plus, Trash2 } from 'lucide-react';
import type { EncuestaDocente } from '../types';

interface EncuestaTabProps {
  encuestas: EncuestaDocente[];
  onAdd: (encuesta: Omit<EncuestaDocente, 'id' | 'promedio'>) => void;
  onRemove: (id: number) => void;
  onNotify: (message: string, tone?: 'success' | 'info' | 'warning') => void;
}

const SCALE_LABELS: { value: number; short: string; label: string }[] = [
  { value: 4, short: '4', label: '4 - Totalmente de acuerdo' },
  { value: 3, short: '3', label: '3 - De acuerdo' },
  { value: 2, short: '2', label: '2 - En desacuerdo' },
  { value: 1, short: '1', label: '1 - Totalmente en desacuerdo' },
];

export function EncuestaTab({
  encuestas,
  onAdd,
  onRemove,
  onNotify,
}: EncuestaTabProps) {
  const [docente, setDocente] = useState('');
  const [obs, setObs] = useState('');
  const [p1, setP1] = useState(4);
  const [p2, setP2] = useState(4);
  const [p3, setP3] = useState(4);
  const [p4, setP4] = useState(4);
  const docenteRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = docente.trim();
    if (!trimmed) return;
    onAdd({
      docente: trimmed,
      p1,
      p2,
      p3,
      p4,
      obs: obs.trim(),
    });
    setDocente('');
    setObs('');
    onNotify('Encuesta docente registrada', 'success');
  };

  return (
    <div className="rounded-2xl border border-slate-800/90 bg-[#0C121E]/90 p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-2 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-50">
            Apéndice B: «Encuesta a los Profes»
          </h2>
          <p className="mt-0.5 text-sm text-slate-400">
            Escala del 1 al 4 (1 = Totalmente en desacuerdo · 4 = Totalmente de acuerdo).
          </p>
        </div>
        <span className="text-xs font-medium text-sky-300/90 whitespace-nowrap shrink-0">
          Percepción docente
        </span>
      </div>

      {/* Formulario Encuesta */}
      <form
        onSubmit={handleSubmit}
        className="mt-5 space-y-4 rounded-xl border border-slate-800/80 bg-[#070B12]/70 p-4"
      >
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enc-docente"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Nombre o Área del Docente *
            </label>
            <input
              ref={docenteRef}
              id="enc-docente"
              type="text"
              required
              value={docente}
              onChange={(e) => setDocente(e.target.value)}
              placeholder="Ej. Prof. Carlos - Educación Física"
              className="w-full rounded-xl border border-slate-800 bg-[#0C121E] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-teal-400/70 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
            />
          </div>

          <div>
            <label
              htmlFor="enc-obs"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Observación o Sugerencia
            </label>
            <input
              id="enc-obs"
              type="text"
              value={obs}
              onChange={(e) => setObs(e.target.value)}
              placeholder="Ej. Excelente velocidad del servidor Kiwix"
              className="w-full rounded-xl border border-slate-800 bg-[#0C121E] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-teal-400/70 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800/90 bg-[#0C121E] p-3.5">
            <label
              htmlFor="enc-p1"
              className="mb-2 block text-xs font-medium text-slate-200"
            >
              1. Continuidad: Impartió clase sin interrupciones
            </label>
            <select
              id="enc-p1"
              value={p1}
              onChange={(e) => setP1(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-800 bg-[#070B12] px-3 py-2 text-sm text-slate-100 focus:border-teal-400/70 focus:outline-none"
            >
              {SCALE_LABELS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-[#0C121E] p-3.5">
            <label
              htmlFor="enc-p2"
              className="mb-2 block text-xs font-medium text-slate-200"
            >
              2. Facilidad de uso: Acceso rápido a Kiwix
            </label>
            <select
              id="enc-p2"
              value={p2}
              onChange={(e) => setP2(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-800 bg-[#070B12] px-3 py-2 text-sm text-slate-100 focus:border-teal-400/70 focus:outline-none"
            >
              {SCALE_LABELS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-[#0C121E] p-3.5">
            <label
              htmlFor="enc-p3"
              className="mb-2 block text-xs font-medium text-slate-200"
            >
              3. Bienestar docente: El «Plan B» redujo el estrés
            </label>
            <select
              id="enc-p3"
              value={p3}
              onChange={(e) => setP3(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-800 bg-[#070B12] px-3 py-2 text-sm text-slate-100 focus:border-teal-400/70 focus:outline-none"
            >
              {SCALE_LABELS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-[#0C121E] p-3.5">
            <label
              htmlFor="enc-p4"
              className="mb-2 block text-xs font-medium text-slate-200"
            >
              4. Participación: Mayor interés estudiantil
            </label>
            <select
              id="enc-p4"
              value={p4}
              onChange={(e) => setP4(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-800 bg-[#070B12] px-3 py-2 text-sm text-slate-100 focus:border-teal-400/70 focus:outline-none"
            >
              {SCALE_LABELS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap transition duration-150 hover:bg-sky-300 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <Plus className="h-4 w-4" strokeWidth={2.4} />
            <span>Registrar Encuesta Docente</span>
          </button>
        </div>
      </form>

      {/* Tabla Encuestas */}
      {encuestas.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 py-12 text-center px-4">
          <ClipboardCheck
            className="h-8 w-8 text-slate-600 mb-3"
            strokeWidth={1.6}
          />
          <p className="text-sm font-medium text-slate-300">
            Aún no se han registrado encuestas de docentes
          </p>
          <p className="mt-1 text-xs text-slate-500 max-w-md">
            Evalúa la percepción de los profesores sobre la continuidad de clases y el servidor Kiwix.
          </p>
          <button
            type="button"
            onClick={() => docenteRef.current?.focus()}
            className="mt-4 rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 transition cursor-pointer"
          >
            Registrar primera encuesta
          </button>
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-800 text-xs font-medium text-slate-400">
                <th className="py-3 px-3">Docente / Área</th>
                <th className="py-3 px-3 text-center">Continuidad</th>
                <th className="py-3 px-3 text-center">Facilidad</th>
                <th className="py-3 px-3 text-center">Bienestar</th>
                <th className="py-3 px-3 text-center">Participación</th>
                <th className="py-3 px-3 text-center">Promedio</th>
                <th className="py-3 px-3">Observación</th>
                <th className="py-3 px-3 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-sm">
              {encuestas.map((enc) => (
                <tr
                  key={enc.id}
                  className="transition-colors hover:bg-slate-800/35"
                >
                  <td className="py-3 px-3 font-semibold text-slate-100">
                    {enc.docente}
                  </td>
                  <td className="py-3 px-3 text-center font-mono-tabular text-slate-300">
                    {enc.p1}/4
                  </td>
                  <td className="py-3 px-3 text-center font-mono-tabular text-slate-300">
                    {enc.p2}/4
                  </td>
                  <td className="py-3 px-3 text-center font-mono-tabular text-slate-300">
                    {enc.p3}/4
                  </td>
                  <td className="py-3 px-3 text-center font-mono-tabular text-slate-300">
                    {enc.p4}/4
                  </td>
                  <td className="py-3 px-3 text-center font-mono-tabular font-bold text-sky-300">
                    {enc.promedio}
                  </td>
                  <td className="py-3 px-3 text-xs text-slate-400 max-w-xs truncate">
                    {enc.obs || '—'}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        onRemove(enc.id);
                        onNotify('Encuesta eliminada', 'info');
                      }}
                      aria-label={`Eliminar encuesta de ${enc.docente}`}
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
