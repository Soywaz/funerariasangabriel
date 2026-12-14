import {
  Component,
  DestroyRef,
  effect,
  ElementRef,
  HostListener,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { Obituary } from '../../models/obituary.model';
import { ShareService } from '../../services/share.service';
import { SgIconComponent } from '../sg-icon/sg-icon.component';

@Component({
  selector: 'app-share-modal',
  imports: [SgIconComponent],
  styles: [':host { display: contents; }'],
  templateUrl: './share-modal.component.html',
})
export class ShareModalComponent {
  private readonly shareService = inject(ShareService);
  private readonly destroyRef = inject(DestroyRef);

  readonly obituary = input<Obituary | null>(null);
  readonly closed = output<void>();
  readonly closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');

  constructor() {
    effect(() => {
      const obit = this.obituary();
      if (obit) {
        document.body.classList.add('sg-no-scroll');
        window.setTimeout(() => {
          this.closeBtn()?.nativeElement.focus();
        }, 0);
      } else {
        document.body.classList.remove('sg-no-scroll');
      }
    });

    this.destroyRef.onDestroy(() => {
      document.body.classList.remove('sg-no-scroll');
    });
  }

  onBackdropClick(ev: MouseEvent): void {
    if (ev.target === ev.currentTarget) {
      this.close();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.obituary()) {
      this.close();
    }
  }

  close(): void {
    this.closed.emit();
  }

  share(channel: 'whatsapp' | 'facebook' | 'x' | 'email' | 'copy'): void {
    const obit = this.obituary();
    if (!obit) return;
    if (channel === 'whatsapp') this.shareService.shareWhatsApp(obit);
    else if (channel === 'facebook') this.shareService.shareFacebook(obit);
    else if (channel === 'x') this.shareService.shareX(obit);
    else if (channel === 'email') this.shareService.shareEmail(obit);
    else if (channel === 'copy') this.shareService.copyLink(obit);
  }
}
