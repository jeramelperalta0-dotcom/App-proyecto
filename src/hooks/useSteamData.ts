import { useEffect, useState } from 'react';
import type {
  AppMeta,
  EncuestaDocente,
  EquipoCenso,
  RegistroEnergia,
  SteamAppData,
} from '../types';

const STORAGE_KEY = 'aulas_resilientes_steam_v1';

const DEFAULT_DATA: SteamAppData = {
  meta: {
    centro: '',
    aula: '',
    equipo: '',
  },
  censo: [],
  energia: [],
  encuestas: [],
};

function loadInitialData(): SteamAppData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_DATA;
    const parsed = JSON.parse(saved) as Partial<SteamAppData>;
    return {
      meta: {
        centro: parsed.meta?.centro ?? '',
        aula: parsed.meta?.aula ?? '',
        equipo: parsed.meta?.equipo ?? '',
      },
      censo: Array.isArray(parsed.censo) ? parsed.censo : [],
      energia: Array.isArray(parsed.energia) ? parsed.energia : [],
      encuestas: Array.isArray(parsed.encuestas) ? parsed.encuestas : [],
    };
  } catch {
    return DEFAULT_DATA;
  }
}

export function useSteamData() {
  const [data, setData] = useState<SteamAppData>(loadInitialData);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Storage quota or private mode fallback
    }
  }, [data]);

  const updateMeta = (field: keyof AppMeta, value: string) => {
    setData((prev) => ({
      ...prev,
      meta: {
        ...prev.meta,
        [field]: value,
      },
    }));
  };

  const addEquipo = (equipo: Omit<EquipoCenso, 'id'>) => {
    setData((prev) => ({
      ...prev,
      censo: [...prev.censo, { ...equipo, id: Date.now() }],
    }));
  };

  const removeEquipo = (id: number) => {
    setData((prev) => ({
      ...prev,
      censo: prev.censo.filter((item) => item.id !== id),
    }));
  };

  const addEnergia = (registro: Omit<RegistroEnergia, 'id'>) => {
    setData((prev) => ({
      ...prev,
      energia: [...prev.energia, { ...registro, id: Date.now() }],
    }));
  };

  const removeEnergia = (id: number) => {
    setData((prev) => ({
      ...prev,
      energia: prev.energia.filter((item) => item.id !== id),
    }));
  };

  const addEncuesta = (encuesta: Omit<EncuestaDocente, 'id' | 'promedio'>) => {
    const promedio = (
      (encuesta.p1 + encuesta.p2 + encuesta.p3 + encuesta.p4) /
      4
    ).toFixed(2);
    setData((prev) => ({
      ...prev,
      encuestas: [
        ...prev.encuestas,
        { ...encuesta, id: Date.now(), promedio },
      ],
    }));
  };

  const removeEncuesta = (id: number) => {
    setData((prev) => ({
      ...prev,
      encuestas: prev.encuestas.filter((item) => item.id !== id),
    }));
  };

  const resetAllData = () => {
    setData(DEFAULT_DATA);
  };

  return {
    data,
    updateMeta,
    addEquipo,
    removeEquipo,
    addEnergia,
    removeEnergia,
    addEncuesta,
    removeEncuesta,
    resetAllData,
  };
}
