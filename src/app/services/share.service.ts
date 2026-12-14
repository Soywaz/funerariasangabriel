import { inject, Injectable } from '@angular/core';
import { Obituary } from '../models/obituary.model';
import { ToastService } from './toast.service';

@Injectable({ providedIn: 'root' })
export class ShareService {
  private readonly toast = inject(ToastService);

  getObituaryUrl(id: string): string {
    try {
      return new URL(
        'obituario/' + encodeURIComponent(id),
        window.location.origin
      ).toString();
    } catch {
      return '/obituario/' + encodeURIComponent(id);
    }
  }

  buildShareText(obituary: Obituary): string {
    return (
      'En memoria de ' +
      obituary.nombre +
      ' (' +
      obituary.anios +
      '). Consulta la información de velación, exequias y deja tu mensaje de condolencia en el Obituario de Funeraria San Gabriel:'
    );
  }

  shareWhatsApp(obituary: Obituary): void {
    const url = this.getObituaryUrl(obituary.id);
    const text = this.buildShareText(obituary) + ' ' + url;
    window.open(
      'https://wa.me/?text=' + encodeURIComponent(text),
      '_blank',
      'noopener,noreferrer'
    );
  }

  shareFacebook(obituary: Obituary): void {
    const url = this.getObituaryUrl(obituary.id);
    window.open(
      'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url),
      '_blank',
      'noopener,noreferrer'
    );
  }

  shareX(obituary: Obituary): void {
    const url = this.getObituaryUrl(obituary.id);
    const text =
      'En memoria de ' + obituary.nombre + ' — Obituario Funeraria San Gabriel';
    window.open(
      'https://twitter.com/intent/tweet?text=' +
        encodeURIComponent(text) +
        '&url=' +
        encodeURIComponent(url),
      '_blank',
      'noopener,noreferrer'
    );
  }

  shareEmail(obituary: Obituary): void {
    const url = this.getObituaryUrl(obituary.id);
    const subject = 'Obituario: ' + obituary.nombre + ' — Funeraria San Gabriel';
    const body =
      this.buildShareText(obituary) +
      '\n\n' +
      url +
      '\n\nVelación: ' +
      obituary.velacion.lugar +
      ' (' +
      obituary.velacion.sala +
      ')\n' +
      obituary.velacion.direccion +
      '\nFecha: ' +
      obituary.velacion.fecha +
      ' · ' +
      obituary.velacion.horario;
    window.location.href =
      'mailto:?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(body);
  }

  copyLink(obituary: Obituary): Promise<boolean> {
    const url = this.getObituaryUrl(obituary.id);
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard
        .writeText(url)
        .then(() => {
          this.toast.show('Enlace del obituario copiado al portapapeles');
          return true;
        })
        .catch(() => this.fallbackCopy(url));
    }
    return Promise.resolve(this.fallbackCopy(url));
  }

  canNativeShare(): boolean {
    return typeof navigator !== 'undefined' && typeof navigator.share === 'function';
  }

  nativeShare(obituary: Obituary): Promise<boolean> {
    const url = this.getObituaryUrl(obituary.id);
    if (this.canNativeShare()) {
      return navigator
        .share({
          title: 'Obituario: ' + obituary.nombre + ' | Funeraria San Gabriel',
          text: this.buildShareText(obituary),
          url,
        })
        .then(() => true)
        .catch(() => false);
    }
    return this.copyLink(obituary);
  }

  private fallbackCopy(text: string): boolean {
    try {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(temp);
      if (ok) {
        this.toast.show('Enlace del obituario copiado al portapapeles');
      } else {
        this.toast.show(
          'No se pudo copiar automáticamente; copia la URL del navegador'
        );
      }
      return ok;
    } catch {
      this.toast.show('No se pudo copiar automáticamente');
      return false;
    }
  }
}
