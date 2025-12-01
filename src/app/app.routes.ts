import { Routes } from '@angular/router';
import { DailyInspirationComponent } from './pages/daily-inspiration/daily-inspiration.component';

export const routes: Routes = [
  { path: '', component: DailyInspirationComponent },
  { path: '**', redirectTo: '' },
];
