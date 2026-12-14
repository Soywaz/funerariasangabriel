import { Component, input } from '@angular/core';
import { SgIconComponent } from '../sg-icon/sg-icon.component';

@Component({
  selector: 'app-support-band',
  imports: [SgIconComponent],
  styles: [':host { display: contents; }'],
  templateUrl: './support-band.component.html',
})
export class SupportBandComponent {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly whatsappUrl = input.required<string>();
  readonly whatsappLabel = input.required<string>();
  readonly phoneLabel = input.required<string>();
}
