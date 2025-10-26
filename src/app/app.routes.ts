import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    /* Carga Perezona o por demanda
      loadComponent: () => import( './gifs/pages/dashboard-page/dashboard-page' ).then( component => component.DashboardPage ) */
    loadComponent: () => import( './gifs/pages/dashboard-page/dashboard-page' )
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
