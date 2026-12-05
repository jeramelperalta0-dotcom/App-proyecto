import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { CensoTab } from './components/CensoTab';
import { DriveTab } from './components/DriveTab';
import { EncuestaTab } from './components/EncuestaTab';
import { EnergiaTab } from './components/EnergiaTab';
import { KpiStrip } from './components/KpiStrip';
import { MetaBar } from './components/MetaBar';
import { TopBar } from './components/TopBar';
import { useSteamData } from './hooks/useSteamData';
import type { TabId, ToastState } from './types';
import { exportCsvForDrive } from './utils/exportDrive';

export default function App() {
  const {
    data,
    updateMeta,
    addEquipo,
    removeEquipo,
    addEnergia,
    removeEnergia,
    addEncuesta,
    removeEncuesta,
    resetAllData,
  } = useSteamData();

  const [activeTab, setActiveTab] = useState<TabId>('censo');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toast, setToast] = useState<ToastState>({
    visible: false,
    message: '',
    tone: 'success',
  });
  const toastTimer = useRef<number | null>(null);

  const notify = (
    message: string,
    tone: 'success' | 'info' | 'warning' = 'success'
  ) => {
    setToast({ visible: true, message, tone });
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        window.clearTimeout(toastTimer.current);
      }
    };
  }, []);

  const handleGlobalExportCsv = () => {
    exportCsvForDrive(data);
    notify('Archivo CSV generado para Google Drive', 'success');
  };

  const handleConfirmReset = () => {
    resetAllData();
    setConfirmOpen(false);
    notify('Todos los datos han sido reiniciados', 'info');
  };

  return (
    <div className="futuristic-backdrop flex min-h-screen flex-col text-slate-100">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onExportCsv={handleGlobalExportCsv}
      />

      <MetaBar meta={data.meta} onChangeMeta={updateMeta} />

      <KpiStrip data={data} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
        {activeTab === 'censo' && (
          <CensoTab
            equipos={data.censo}
            onAdd={addEquipo}
            onRemove={removeEquipo}
            onNotify={notify}
          />
        )}
        {activeTab === 'energia' && (
          <EnergiaTab
            registros={data.energia}
            onAdd={addEnergia}
            onRemove={removeEnergia}
            onNotify={notify}
          />
        )}
        {activeTab === 'encuesta' && (
          <EncuestaTab
            encuestas={data.encuestas}
            onAdd={addEncuesta}
            onRemove={removeEncuesta}
            onNotify={notify}
          />
        )}
        {activeTab === 'drive' && (
          <DriveTab
            data={data}
            onNotify={notify}
            onRequestReset={() => setConfirmOpen(true)}
          />
        )}
      </main>

      <footer className="mt-auto border-t border-slate-800/80 bg-[#070B12]/90 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <p>
            <strong className="font-semibold text-slate-300">
              Aulas Resilientes y Conectadas
            </strong>{' '}
            · Metodología ABP + STEAM (MINERD)
          </p>
          <p>Almacenamiento local sin conexión a internet</p>
        </div>
      </footer>

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-5 right-5 z-50 transition-all duration-200 ${
          toast.visible
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <div className="flex items-center gap-3 rounded-xl border border-slate-700/90 bg-[#0C121E] px-4 py-3 shadow-2xl">
          {toast.tone === 'success' && (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" />
          )}
          {toast.tone === 'info' && (
            <Info className="h-4 w-4 shrink-0 text-sky-400" />
          )}
          {toast.tone === 'warning' && (
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
          )}
          <span className="text-sm font-medium text-slate-100">
            {toast.message}
          </span>
        </div>
      </div>

      {/* Custom Confirmation Modal */}
      {confirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-[#0C121E] p-6 shadow-2xl">
            <h3
              id="confirm-title"
              className="font-display text-lg font-bold text-slate-50"
            >
              ¿Borrar todos los datos registrados?
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Se eliminarán todos los equipos del censo, bitácoras de energía y encuestas guardadas en este navegador.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="rounded-xl px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-500 cursor-pointer"
              >
                Sí, borrar todo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
