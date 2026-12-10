import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent), title: 'San Juan | Inicio' },
  { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent), title: 'San Juan | Panel' },
  { path: 'campana', loadComponent: () => import('./features/campaign/campaign.component').then((m) => m.CampaignComponent), title: 'San Juan | Campaña' },
  { path: 'vendedores', loadComponent: () => import('./features/sellers/sellers.component').then((m) => m.SellersComponent), title: 'San Juan | Vendedores' },
  { path: 'series', loadComponent: () => import('./features/lottery-series/lottery-series.component').then((m) => m.LotterySeriesComponent), title: 'San Juan | Series' },
  { path: 'ventas', loadComponent: () => import('./features/sales/sales.component').then((m) => m.SalesComponent), title: 'San Juan | Ventas' },
  { path: 'devoluciones', loadComponent: () => import('./features/returns/returns.component').then((m) => m.ReturnsComponent), title: 'San Juan | Devoluciones' },
  { path: 'portal-vendedor', loadComponent: () => import('./features/seller-portal/seller-portal.component').then((m) => m.SellerPortalComponent), title: 'San Juan | Portal del vendedor' },
  { path: 'operaciones', loadComponent: () => import('./features/operations/operations.component').then((m) => m.OperationsComponent), title: 'San Juan | Operaciones' },
  { path: 'tutorial', loadComponent: () => import('./features/tutorial/tutorial-index.component').then((m) => m.TutorialIndexComponent), title: 'San Juan | Tutorial' },
  { path: 'tutorial/:slug', loadComponent: () => import('./features/tutorial/lesson.component').then((m) => m.LessonComponent), title: 'San Juan | Lección' },
  { path: '**', redirectTo: '' }
];
