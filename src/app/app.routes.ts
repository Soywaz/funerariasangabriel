import { Routes } from '@angular/router';
import { DirectoryPageComponent } from './pages/directory/directory-page.component';
import { ObituaryDetailPageComponent } from './pages/obituary-detail/obituary-detail-page.component';

export const routes: Routes = [
  { path: '', component: DirectoryPageComponent, pathMatch: 'full' },
  { path: 'index.html', component: DirectoryPageComponent },
  { path: 'obituario/:id', component: ObituaryDetailPageComponent },
  { path: 'obituario', component: ObituaryDetailPageComponent },
  { path: 'obituario.html', component: ObituaryDetailPageComponent },
  { path: '**', redirectTo: '' },
];
