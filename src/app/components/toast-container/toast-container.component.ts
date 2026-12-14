import { Component, inject } from '@angular/core';
import { ToastService } from '../../services/toast.service';
import { SgIconComponent } from '../sg-icon/sg-icon.component';

@Component({
  selector: 'app-toast-container',
  imports: [SgIconComponent],
  styles: [':host { display: contents; }'],
  template: `
    <div id="sgToastContainer" class="sg-toast-container" aria-live="polite">
      @for (toast of toastService.toasts(); track toast.id) {
        <div
          class="sg-toast"
          [style.opacity]="toast.fading ? '0' : null"
          [style.transition]="toast.fading ? 'opacity 0.25s ease' : null"
        >
          <svg sgIcon="check-circle"></svg>
          <span>{{ toast.message }}</span>
        </div>
      }
    </div>
  `,
})
export class ToastContainerComponent {
  readonly toastService = inject(ToastService);
}
