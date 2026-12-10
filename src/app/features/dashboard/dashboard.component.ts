import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SELLER_TYPE_LABELS, SellerType } from '../../core/models/lottery.models';
import { campaignProgressPercentage, calculateSellerMetrics } from '../../core/services/lottery-engine';
import { LotteryStoreService } from '../../core/services/lottery-store.service';
import { KpiCardComponent } from '../../shared/components/kpi-card.component';
import { ProgressBarComponent } from '../../shared/components/progress-bar.component';

@Component({
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DecimalPipe, KpiCardComponent, ProgressBarComponent],
  template: `
    <div class="page-shell">
      <div class="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3 mb-4">
        <div>
          <p class="text-muted-sj mb-1">Área de gestión</p>
          <h1>Panel de campaña</h1>
          <p class="mb-0">Indicadores calculados desde el estado reactivo de la aplicación.</p>
        </div>
        <div class="d-flex gap-2">
          <a routerLink="/tutorial/reactividad-signals" class="btn btn-sj-outline">¿Cómo funciona en Angular?</a>
          <button type="button" class="btn btn-outline-danger" (click)="resetDemo()"><i class="bi bi-arrow-counterclockwise me-1"></i>Reiniciar demo</button>
        </div>
      </div>

      @if (store.loading()) {
        <div class="section-card text-center py-5"><div class="spinner-border text-success" role="status"><span class="visually-hidden">Cargando</span></div></div>
      } @else {
        @if (store.loadError(); as error) {
          <div class="alert alert-danger">{{ error }}</div>
        } @else {
          @if (store.metrics(); as metrics) {
        <div class="row g-3">
          <div class="col-sm-6 col-xl-3"><app-kpi-card label="Décimos totales" [value]="(metrics.totalTickets | number) ?? ''" icon="bi-collection" [lessonLink]="['/tutorial/reactividad-signals']" /></div>
          <div class="col-sm-6 col-xl-3"><app-kpi-card label="Asignados" [value]="(metrics.assignedTickets | number) ?? ''" icon="bi-person-check" help="Disponibles o vendidos." /></div>
          <div class="col-sm-6 col-xl-3"><app-kpi-card label="Sin asignar" [value]="(metrics.unassignedTickets | number) ?? ''" icon="bi-inbox" /></div>
          <div class="col-sm-6 col-xl-3"><app-kpi-card label="Devueltos" [value]="(metrics.returnedTickets | number) ?? ''" icon="bi-arrow-return-left" help="Pueden reasignarse posteriormente." /></div>
          <div class="col-sm-6 col-xl-3"><app-kpi-card label="Vendidos" [value]="(metrics.soldTickets | number) ?? ''" icon="bi-check2-circle" help="{{ metrics.salePercentage }}% de la campaña" /></div>
          <div class="col-sm-6 col-xl-3"><app-kpi-card label="Importe vendido simulado" [value]="(metrics.soldAmount | currency:'EUR') ?? ''" icon="bi-cash-stack" help="No representa dinero cobrado." /></div>
          <div class="col-sm-6 col-xl-3"><app-kpi-card label="Recargo generado" [value]="(metrics.generatedSurcharge | currency:'EUR') ?? ''" icon="bi-piggy-bank" /></div>
          <div class="col-sm-6 col-xl-3"><app-kpi-card label="Vendedores activos" [value]="(metrics.activeSellers | number) ?? ''" icon="bi-people" /></div>
        </div>

        <div class="row g-3 mt-1">
          <div class="col-lg-7">
            <section class="section-card h-100">
              <h2>Progreso y distribución</h2>
              <div class="mb-4">
                <app-progress-bar [value]="metrics.salePercentage" label="Porcentaje vendido" />
              </div>
              <div class="mb-4">
                <app-progress-bar [value]="campaignProgress()" label="Progreso temporal de campaña" />
              </div>
              <h3 class="h5">Distribución por tipo de vendedor</h3>
              @for (item of typeDistribution(); track item.type) {
                <div class="mb-3">
                  <div class="d-flex justify-content-between small"><span>{{ labels[item.type] }}</span><span>{{ item.sold }} vendidos / {{ item.assigned }} asignados</span></div>
                  <div class="progress"><div class="progress-bar bg-success" [style.width.%]="item.percentage"></div></div>
                </div>
              }
            </section>
          </div>
          <div class="col-lg-5">
            <section class="section-card h-100">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <h2 class="mb-0">Resumen de vendedores</h2>
                <a routerLink="/vendedores" class="small">Gestionar</a>
              </div>
              <div class="table-responsive">
                <table class="table table-sm align-middle">
                  <thead><tr><th>Vendedor</th><th class="text-end">Asign.</th><th class="text-end">Vend.</th><th class="text-end">%</th></tr></thead>
                  <tbody>
                    @for (seller of sellerRows(); track seller.id) {
                      <tr>
                        <td>{{ seller.displayName }}</td>
                        <td class="text-end">{{ seller.metrics.assignedTickets }}</td>
                        <td class="text-end">{{ seller.metrics.soldTickets }}</td>
                        <td class="text-end">{{ seller.metrics.salePercentage | number:'1.0-1' }}%</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>
          }
        }
      }
    </div>
  `
})
export class DashboardComponent {
  readonly store = inject(LotteryStoreService);
  readonly labels = SELLER_TYPE_LABELS;

  readonly campaignProgress = computed(() => {
    const campaign = this.store.state()?.campaign;
    return campaign ? Math.round(campaignProgressPercentage(campaign) * 10) / 10 : 0;
  });

  readonly sellerRows = computed(() => {
    const state = this.store.state();
    if (!state) return [];
    return state.sellers.filter((seller) => seller.active).map((seller) => ({
      ...seller,
      metrics: calculateSellerMetrics(state, seller.id)
    }));
  });

  readonly typeDistribution = computed(() => {
    const state = this.store.state();
    if (!state) return [];
    return (Object.keys(this.labels) as SellerType[]).map((type) => {
      const sellerIds = state.sellers.filter((seller) => seller.type === type && seller.active).map((seller) => seller.id);
      const tickets = state.tickets.filter((ticket) => ticket.assignedSellerId && sellerIds.includes(ticket.assignedSellerId));
      const assigned = tickets.length;
      const sold = tickets.filter((ticket) => ticket.status === 'sold').length;
      return { type, assigned, sold, percentage: assigned === 0 ? 0 : Math.round((sold / assigned) * 100) };
    });
  });

  resetDemo(): void {
    if (window.confirm('Se eliminarán los cambios locales y se restaurarán los datos iniciales de demostración. ¿Continuar?')) {
      this.store.resetDemonstration();
    }
  }
}
