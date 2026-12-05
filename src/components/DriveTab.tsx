import { Copy, FileSpreadsheet, FileText, RotateCcw } from 'lucide-react';
import type { SteamAppData } from '../types';
import {
  copySummaryToClipboard,
  exportCsvForDrive,
  exportSummaryTxt,
  generateSummaryReport,
} from '../utils/exportDrive';

interface DriveTabProps {
  data: SteamAppData;
  onNotify: (message: string, tone?: 'success' | 'info' | 'warning') => void;
  onRequestReset: () => void;
}

export function DriveTab({ data, onNotify, onRequestReset }: DriveTabProps) {
  const previewText = generateSummaryReport(data);

  const handleDownloadCsv = () => {
    exportCsvForDrive(data);
    onNotify('Archivo CSV listo para subir a Google Drive', 'success');
  };

  const handleDownloadTxt = () => {
    exportSummaryTxt(data);
    onNotify('Informe ejecutivo descargado', 'success');
  };

  const handleCopy = async () => {
    const ok = await copySummaryToClipboard(data);
    if (ok) {
      onNotify('Resumen copiado al portapapeles', 'success');
    } else {
      onNotify('No se pudo copiar automáticamente', 'warning');
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800/90 bg-[#0C121E]/90 p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-2 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-50">
            Auto-Generador de Archivos de Evidencia
          </h2>
          <p className="mt-0.5 text-sm text-slate-400">
            Descarga los datos consolidados para Google Sheets o copia el guion calculado para tu presentación.
          </p>
        </div>
        <span className="text-xs font-medium text-teal-300/90 whitespace-nowrap shrink-0">
          Compatible con Google Drive y Excel
        </span>
      </div>

      {/* 3 Acciones de Exportación */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#070B12]/70 p-5">
          <div>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-teal-400/30 bg-teal-400/10 text-teal-300">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <h3 className="font-display text-base font-bold text-slate-100">
              1. Archivo Maestro CSV
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Genera un archivo <strong className="text-slate-200">.csv</strong> con todas las tablas (Censo, Energía y Encuestas) listo para abrirse en Google Sheets.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="mt-5 w-full rounded-xl bg-teal-400 px-4 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap transition duration-150 hover:bg-teal-300 active:scale-[0.98] cursor-pointer"
          >
            Descargar CSV para Drive
          </button>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#070B12]/70 p-5">
          <div>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-300">
              <FileText className="h-5 w-5" />
            </div>
            <h3 className="font-display text-base font-bold text-slate-100">
              2. Informe Ejecutivo Pitch
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Calcula porcentajes reales del aula para rellenar las diapositivas de exposición y subir el informe a Google Docs.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadTxt}
            className="mt-5 w-full rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap transition duration-150 hover:bg-sky-300 active:scale-[0.98] cursor-pointer"
          >
            Descargar Informe (.txt)
          </button>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#070B12]/70 p-5">
          <div>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
              <Copy className="h-5 w-5" />
            </div>
            <h3 className="font-display text-base font-bold text-slate-100">
              3. Copiar Resumen Rápido
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Copia las métricas consolidadas al portapapeles para pegarlas directamente en Google Docs o mensajería.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="mt-5 w-full rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap transition duration-150 hover:bg-amber-300 active:scale-[0.98] cursor-pointer"
          >
            Copiar al Portapapeles
          </button>
        </div>
      </div>

      {/* Vista Previa en Vivo */}
      <div className="mt-6">
        <div className="mb-2.5 flex items-center justify-between gap-4">
          <h3 className="text-xs font-semibold text-slate-300">
            Vista Previa del Archivo Auto-Generado
          </h3>
          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-rose-400 transition hover:bg-rose-500/10 hover:text-rose-300 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reiniciar todos los datos</span>
          </button>
        </div>
        <pre className="max-h-72 overflow-x-auto rounded-xl border border-slate-800 bg-[#05080E] p-4 font-mono-tabular text-xs leading-relaxed text-teal-300/90">
          {previewText}
        </pre>
      </div>
    </div>
  );
}
