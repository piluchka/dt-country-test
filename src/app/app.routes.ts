import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((c) => c.Home),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/country/country').then((c) => c.Country),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/home/home').then((c) => c.Home),
    redirectTo: '',
    pathMatch: 'full',
  },
];
