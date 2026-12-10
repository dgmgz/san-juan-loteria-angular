import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LotteryStoreService } from '../../core/services/lottery-store.service';

@Component({
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  template: `
    <div class="page-shell">
      <section class="hero-panel">
        <div class="row align-items-center g-4">
          <div class="col-lg-8">
            <p class="badge badge-sj mb-3">Actividad académica UNIR · Angular</p>
            <h1>Desarrollo de un sistema de gestión de lotería mediante Angular</h1>
            <p class="lead mt-3">
              Una aplicación frontend completa que simula la distribución de décimos de la Lotería de Navidad
              entre vendedores ficticios y que, al mismo tiempo, funciona como tutorial práctico del framework.
            </p>
            <p>
              El caso de estudio se inspira en una necesidad de digitalización de la Cofradía de San Juan Evangelista
              de Ocaña, pero todos los vendedores, operaciones e importes son inventados. No existe conexión con sistemas reales.
            </p>
            <div class="d-flex flex-wrap gap-2 mt-4">
              <a routerLink="/dashboard" class="btn btn-sj-primary btn-lg"><i class="bi bi-speedometer2 me-2"></i>Abrir gestión</a>
              <a routerLink="/tutorial" class="btn btn-sj-outline btn-lg"><i class="bi bi-mortarboard me-2"></i>Comenzar tutorial</a>
            </div>
          </div>
          <div class="col-lg-4">
            <div class="card-soft">
              <h2 class="h4">Campaña de demostración</h2>
              @if (store.state(); as state) {
                <dl class="row small mb-0">
                  <dt class="col-6">Número</dt><dd class="col-6">{{ state.campaign.lotteryNumber }}</dd>
                  <dt class="col-6">Series</dt><dd class="col-6">{{ state.campaign.totalSeries }}</dd>
                  <dt class="col-6">Décimos</dt><dd class="col-6">{{ state.tickets.length }}</dd>
                  <dt class="col-6">Venta simulada</dt><dd class="col-6">{{ state.campaign.salePrice | currency:'EUR':'symbol':'1.0-0' }}</dd>
                </dl>
              }
            </div>
          </div>
        </div>
      </section>

      <section class="row g-3 mt-4">
        <div class="col-md-4">
          <div class="section-card h-100">
            <i class="bi bi-boxes fs-2 text-success" aria-hidden="true"></i>
            <h2 class="h4 mt-2">Gestión funcional</h2>
            <p>Control de series, asignaciones, ventas simuladas, devoluciones, reasignaciones e indicadores dinámicos.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="section-card h-100">
            <i class="bi bi-journal-code fs-2 text-success" aria-hidden="true"></i>
            <h2 class="h4 mt-2">Tutorial integrado</h2>
            <p>Veinte capítulos progresivos explican Angular con ejemplos extraídos del código real de esta aplicación.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="section-card h-100">
            <i class="bi bi-arrow-repeat fs-2 text-success" aria-hidden="true"></i>
            <h2 class="h4 mt-2">Estado reactivo</h2>
            <p>Angular Signals actualiza automáticamente importes, porcentajes y contadores cuando cambia un décimo.</p>
            <a routerLink="/tutorial/reactividad-signals">Ver la explicación de Signals</a>
          </div>
        </div>
      </section>
    </div>
  `
})
export class HomeComponent {
  readonly store = inject(LotteryStoreService);
}
