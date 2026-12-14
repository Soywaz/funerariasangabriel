import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { SvgSpriteComponent } from './components/svg-sprite/svg-sprite.component';
import { ToastContainerComponent } from './components/toast-container/toast-container.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    SvgSpriteComponent,
    HeaderComponent,
    FooterComponent,
    ToastContainerComponent,
  ],
  templateUrl: './app.html',
})
export class App {}
