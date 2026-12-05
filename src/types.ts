export type TabId = 'censo' | 'energia' | 'encuesta' | 'drive';

export interface AppMeta {
  centro: string;
  aula: string;
  equipo: string;
}

export type EstadoEquipo = 'Dañado' | 'Funciona';
export type RecuperableOption = 'Sí' | 'No' | 'Ya operativo';

export interface EquipoCenso {
  id: number;
  codigo: string;
  estado: EstadoEquipo;
  falla: string;
  recuperable: RecuperableOption;
}

export interface RegistroEnergia {
  id: number;
  fecha: string;
  asignatura: string;
  perdidas: number;
  ganadas: number;
  fuente: string;
  nota: string;
}

export interface EncuestaDocente {
  id: number;
  docente: string;
  p1: number;
  p2: number;
  p3: number;
  p4: number;
  promedio: string;
  obs: string;
}

export interface SteamAppData {
  meta: AppMeta;
  censo: EquipoCenso[];
  energia: RegistroEnergia[];
  encuestas: EncuestaDocente[];
}

export interface ToastState {
  visible: boolean;
  message: string;
  tone: 'success' | 'info' | 'warning';
}
