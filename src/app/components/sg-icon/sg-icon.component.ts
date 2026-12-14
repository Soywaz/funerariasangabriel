import { Component, input } from '@angular/core';

@Component({
  selector: 'svg[sgIcon]',
  host: {
    class: 'sg-icon',
    'aria-hidden': 'true',
    focusable: 'false',
  },
  template: `<svg:use [attr.href]="'#sg-i-' + sgIcon()" />`,
})
export class SgIconComponent {
  readonly sgIcon = input.required<string>();
}
