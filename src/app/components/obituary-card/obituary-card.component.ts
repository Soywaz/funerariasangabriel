import { Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Obituary } from '../../models/obituary.model';
import { ObituaryService } from '../../services/obituary.service';
import { SgIconComponent } from '../sg-icon/sg-icon.component';

@Component({
  selector: 'article[sgObituaryCard]',
  imports: [RouterLink, SgIconComponent],
  host: {
    class: 'sg-obit-card',
  },
  templateUrl: './obituary-card.component.html',
})
export class ObituaryCardComponent {
  readonly obituaryService = inject(ObituaryService);

  readonly obituary = input.required<Obituary>();
  readonly compact = input<boolean>(false);
  readonly shareRequested = output<{ obituary: Obituary; trigger: HTMLElement }>();

  readonly condolencesCount = computed(
    () => this.obituaryService.getCondolences(this.obituary()).length
  );
  readonly candlesCount = computed(() =>
    this.obituaryService.getCandleCount(this.obituary())
  );

  onShareClick(trigger: HTMLElement): void {
    this.shareRequested.emit({ obituary: this.obituary(), trigger });
  }
}
