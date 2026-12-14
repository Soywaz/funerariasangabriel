import { Component } from '@angular/core';
import { SgIconComponent } from '../sg-icon/sg-icon.component';

@Component({
  selector: 'app-footer',
  imports: [SgIconComponent],
  styles: [':host { display: contents; }'],
  templateUrl: './footer.component.html',
})
export class FooterComponent {}
