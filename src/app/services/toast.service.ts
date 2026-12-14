import { Injectable, signal } from '@angular/core';

export interface ToastItem {
  id: number;
  message: string;
  fading: boolean;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 1;
  readonly toasts = signal<ToastItem[]>([]);

  show(message: string): void {
    const id = this.nextId++;
    this.toasts.update((items) => [...items, { id, message, fading: false }]);

    window.setTimeout(() => {
      this.toasts.update((items) =>
        items.map((item) => (item.id === id ? { ...item, fading: true } : item))
      );
      window.setTimeout(() => {
        this.toasts.update((items) => items.filter((item) => item.id !== id));
      }, 260);
    }, 3200);
  }
}
