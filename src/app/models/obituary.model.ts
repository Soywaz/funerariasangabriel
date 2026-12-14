export type ObituaryStatus = 'en-velacion' | 'exequias-hoy' | 'homenaje';

export interface AntioquiaSede {
  nombre: string;
  badge: string;
  direccion: string;
  mapaUrl: string;
}

export interface CondolenceEntry {
  id: string;
  autor: string;
  relacion: string;
  ciudad: string;
  mensaje: string;
  fecha: string;
  conVela: boolean;
}

export interface NewCondolenceInput {
  autor: string;
  relacion: string;
  ciudad: string;
  mensaje: string;
  conVela: boolean;
}

export interface VelacionInfo {
  sala: string;
  lugar: string;
  direccion: string;
  mapaUrl: string;
  fecha: string;
  horario: string;
}

export interface ExequiasInfo {
  lugar: string;
  direccion: string;
  fecha: string;
  hora: string;
}

export interface DestinoFinalInfo {
  tipo: string;
  lugar: string;
  ciudad: string;
  hora: string;
}

export interface Obituary {
  id: string;
  nombre: string;
  fechaNacimiento: string;
  fechaFallecimiento: string;
  anios: string;
  foto: string;
  region: string;
  ciudad: string;
  sede: string;
  estado: ObituaryStatus;
  estadoLabel: string;
  epitafio: string;
  biografia: string;
  velacion: VelacionInfo;
  exequias: ExequiasInfo;
  destinoFinal: DestinoFinalInfo;
  velasIniciales: number;
  condolenciasIniciales: CondolenceEntry[];
}
