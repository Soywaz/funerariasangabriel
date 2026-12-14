import { Injectable, signal } from '@angular/core';
import {
  SG_ANTIOQUIA_SEDES,
  SG_OBITUARIES,
  SG_REGIONS,
} from '../data/obituaries.data';
import {
  AntioquiaSede,
  CondolenceEntry,
  NewCondolenceInput,
  Obituary,
} from '../models/obituary.model';

const CONDOLENCE_PREFIX = 'sg_condolences_';
const CANDLE_COUNT_PREFIX = 'sg_candles_';
const CANDLE_LIT_PREFIX = 'sg_candle_lit_';

@Injectable({ providedIn: 'root' })
export class ObituaryService {
  private readonly storageVersion = signal(0);

  getObituaries(): readonly Obituary[] {
    return SG_OBITUARIES;
  }

  getRegions(): readonly string[] {
    return SG_REGIONS;
  }

  getAntioquiaSedes(): readonly AntioquiaSede[] {
    return SG_ANTIOQUIA_SEDES;
  }

  findById(id: string): { obituary: Obituary | null; notFoundRequested: boolean } {
    const match = SG_OBITUARIES.find((item) => item.id === id);
    return {
      obituary: match || SG_OBITUARIES[0] || null,
      notFoundRequested: Boolean(id && !match),
    };
  }

  getRelated(obituary: Obituary, limit = 3): Obituary[] {
    const sameRegion = SG_OBITUARIES.filter(
      (item) => item.id !== obituary.id && item.region === obituary.region
    );
    const others = SG_OBITUARIES.filter(
      (item) => item.id !== obituary.id && item.region !== obituary.region
    );
    return sameRegion.concat(others).slice(0, limit);
  }

  getCondolences(obituary: Obituary): CondolenceEntry[] {
    this.storageVersion();
    const saved = this.readStorageJson<CondolenceEntry[]>(
      CONDOLENCE_PREFIX + obituary.id,
      []
    );
    const initial = Array.isArray(obituary.condolenciasIniciales)
      ? obituary.condolenciasIniciales
      : [];
    return [...(Array.isArray(saved) ? saved : []), ...initial];
  }

  addCondolence(obituaryId: string, entry: NewCondolenceInput): CondolenceEntry {
    const key = CONDOLENCE_PREFIX + obituaryId;
    const existing = this.readStorageJson<CondolenceEntry[]>(key, []);
    const list = Array.isArray(existing) ? existing : [];
    const record: CondolenceEntry = {
      id: 'c_' + Date.now(),
      autor: String(entry.autor || '').trim(),
      relacion: String(entry.relacion || 'Amigo(a)').trim(),
      ciudad: String(entry.ciudad || '').trim(),
      mensaje: String(entry.mensaje || '').trim(),
      fecha: this.formatCurrentDateTime(),
      conVela: Boolean(entry.conVela),
    };
    list.unshift(record);
    this.writeStorageJson(key, list);

    if (record.conVela) {
      const baseCandles = this.getStoredCandleDelta(obituaryId);
      this.writeStorageJson(CANDLE_COUNT_PREFIX + obituaryId, baseCandles + 1);
    }

    this.storageVersion.update((v) => v + 1);
    return record;
  }

  isCandleLit(obituaryId: string): boolean {
    this.storageVersion();
    return Boolean(this.readStorageJson<boolean>(CANDLE_LIT_PREFIX + obituaryId, false));
  }

  getCandleCount(obituary: Obituary): number {
    this.storageVersion();
    const initial = Number(obituary.velasIniciales || 0);
    const delta = this.getStoredCandleDelta(obituary.id);
    return Math.max(0, initial + delta);
  }

  toggleCandle(obituary: Obituary): { lit: boolean; count: number } {
    const litNow = !this.isCandleLit(obituary.id);
    let delta = this.getStoredCandleDelta(obituary.id);
    delta = litNow ? delta + 1 : Math.max(0, delta - 1);
    this.writeStorageJson(CANDLE_LIT_PREFIX + obituary.id, litNow);
    this.writeStorageJson(CANDLE_COUNT_PREFIX + obituary.id, delta);
    this.storageVersion.update((v) => v + 1);
    return {
      lit: litNow,
      count: this.getCandleCount(obituary),
    };
  }

  getInitialsAvatarDataUri(nombre: string): string {
    const initials = this.escapeHtml(this.getInitials(nombre));
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="480" viewBox="0 0 400 480">' +
      '<defs>' +
      '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#0f2259"/>' +
      '<stop offset="100%" stop-color="#1e3a8a"/>' +
      '</linearGradient>' +
      '<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#ccb737"/>' +
      '<stop offset="100%" stop-color="#a48616"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<rect width="400" height="480" fill="url(#bg)"/>' +
      '<circle cx="200" cy="215" r="76" fill="none" stroke="url(#gold)" stroke-width="3"/>' +
      '<text x="200" y="232" text-anchor="middle" font-family="Georgia, serif" font-size="48" font-weight="bold" fill="#faf6e1">' +
      initials +
      '</text>' +
      '<text x="200" y="340" text-anchor="middle" font-family="sans-serif" font-size="14" letter-spacing="3" fill="#ccb737">EN MEMORIA</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  onImageError(event: Event, nombre: string): void {
    const img = event.target as HTMLImageElement | null;
    if (!img || img.dataset['fallbackApplied']) return;
    img.dataset['fallbackApplied'] = '1';
    img.src = this.getInitialsAvatarDataUri(nombre);
  }

  private getStoredCandleDelta(obituaryId: string): number {
    const delta = this.readStorageJson<unknown>(CANDLE_COUNT_PREFIX + obituaryId, 0);
    return typeof delta === 'number' ? delta : 0;
  }

  private formatCurrentDateTime(): string {
    try {
      return new Intl.DateTimeFormat('es-CO', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date());
    } catch {
      return 'Reciente';
    }
  }

  private getInitials(nombre: string): string {
    const parts = String(nombre || 'SG')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 0) return 'SG';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  private escapeHtml(str: string): string {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  private readStorageJson<T>(key: string, fallback: T): T {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  }

  private writeStorageJson(key: string, value: unknown): void {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignorar si almacenamiento privado bloquea localStorage
    }
  }
}
