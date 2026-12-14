import {
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  inject,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { SgIconComponent } from '../sg-icon/sg-icon.component';

@Component({
  selector: 'app-header',
  imports: [RouterLink, SgIconComponent],
  styles: [':host { display: contents; }'],
  templateUrl: './header.component.html',
})
export class HeaderComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  readonly isOpen = signal(false);
  readonly openMenuBtn = viewChild<ElementRef<HTMLButtonElement>>('openMenuBtn');
  readonly closeMenuBtn = viewChild<ElementRef<HTMLButtonElement>>('closeMenuBtn');

  ngOnInit(): void {
    if (typeof window.matchMedia === 'function') {
      const desktopQuery = window.matchMedia('(min-width: 769px)');
      const onViewportChange = (e: MediaQueryListEvent) => {
        if (e.matches) {
          this.close(false);
        }
      };
      desktopQuery.addEventListener('change', onViewportChange);
      this.destroyRef.onDestroy(() => {
        desktopQuery.removeEventListener('change', onViewportChange);
      });
    }

    this.destroyRef.onDestroy(() => {
      document.body.classList.remove('sg-no-scroll');
    });
  }

  open(): void {
    this.isOpen.set(true);
    document.body.classList.add('sg-no-scroll');
    window.setTimeout(() => {
      this.closeMenuBtn()?.nativeElement.focus();
    }, 0);
  }

  close(restoreFocus: boolean): void {
    if (!this.isOpen()) return;
    this.isOpen.set(false);
    document.body.classList.remove('sg-no-scroll');
    if (restoreFocus) {
      this.openMenuBtn()?.nativeElement.focus();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isOpen()) {
      this.close(true);
    }
  }
}
