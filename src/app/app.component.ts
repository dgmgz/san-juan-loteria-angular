import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LotteryStoreService } from './core/services/lottery-store.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="topbar">
      <div class="container-fluid d-flex align-items-center gap-3">
        <a routerLink="/" class="brand" aria-label="Ir al inicio de San Juan">
          <img src="assets/branding/logo-provisional.svg" alt="SAN JUAN, logotipo provisional" height="42">
        </a>
        <button class="nav-toggle d-lg-none" type="button" (click)="menuOpen = !menuOpen" [attr.aria-expanded]="menuOpen" aria-controls="main-navigation">
          <i class="bi bi-list" aria-hidden="true"></i> Menú
        </button>
        <nav id="main-navigation" class="main-nav" [class.open]="menuOpen" aria-label="Navegación principal">
          <a routerLink="/dashboard" routerLinkActive="active" (click)="menuOpen=false">Panel</a>
          <a routerLink="/campana" routerLinkActive="active" (click)="menuOpen=false">Campaña</a>
          <a routerLink="/vendedores" routerLinkActive="active" (click)="menuOpen=false">Vendedores</a>
          <a routerLink="/series" routerLinkActive="active" (click)="menuOpen=false">Series</a>
          <a routerLink="/ventas" routerLinkActive="active" (click)="menuOpen=false">Ventas</a>
          <a routerLink="/devoluciones" routerLinkActive="active" (click)="menuOpen=false">Devoluciones</a>
          <a routerLink="/portal-vendedor" routerLinkActive="active" (click)="menuOpen=false">Portal</a>
          <a routerLink="/operaciones" routerLinkActive="active" (click)="menuOpen=false">Historial</a>
          <a routerLink="/tutorial" routerLinkActive="active" class="tutorial-link" (click)="menuOpen=false">Tutorial Angular</a>
        </nav>
      </div>
    </header>

    <div class="academic-notice" role="note">
      Proyecto académico. Datos simulados. No permite realizar compras reales de lotería.
    </div>

    @if (store.feedback(); as feedback) {
      <div class="container-fluid feedback-container">
        <div class="alert alert-dismissible mb-0" [class.alert-success]="feedback.type === 'success'" [class.alert-danger]="feedback.type === 'danger'" role="status">
          {{ feedback.message }}
          <button type="button" class="btn-close" aria-label="Cerrar mensaje" (click)="store.clearFeedback()"></button>
        </div>
      </div>
    }

    <main class="app-main" tabindex="-1">
      <router-outlet />
    </main>

    <footer class="footer">
      <div class="container-fluid d-flex flex-column flex-md-row justify-content-between gap-2">
        <span>UNIR · Desarrollo de Aplicaciones en Red</span>
        <span>Implementación independiente con Angular · versión académica</span>
      </div>
    </footer>
  `,
  styles: []
})
export class AppComponent {
  readonly store = inject(LotteryStoreService);
  menuOpen = false;
}
