import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { calculateSellerMetrics, seriesLabel } from '../../core/services/lottery-engine';
import { LotteryStoreService } from '../../core/services/lottery-store.service';
import { ProgressBarComponent } from '../../shared/components/progress-bar.component';
import { TicketAction, TicketCardComponent } from '../../shared/components/ticket-card.component';

@Component({
  standalone: true,
  imports: [RouterLink, DecimalPipe, ProgressBarComponent, TicketCardComponent],
  template: `
    <div class="page-shell">
      <div class="d-flex justify-content-between align-items-end flex-wrap gap-2 mb-4">
        <div>
          <p class="text-muted-sj mb-1">Simulación académica sin autenticación</p>
          <h1>Portal del vendedor</h1>
        </div>
        <a routerLink="/tutorial/routing-navegacion" class="btn btn-sj-outline">¿Cómo funciona en Angular?</a>
      </div>

      @if (store.state(); as state) {
        <section class="section-card mb-4">
          <label class="form-label" for="portal-seller">Selecciona un vendedor ficticio</label>
          <select id="portal-seller" class="form-select" [value]="selectedSeller()?.id ?? ''" (change)="selectedSellerId.set(asInput($event).value)">
            @for (seller of state.sellers; track seller.id) { @if (seller.active) { <option [value]="seller.id">{{ seller.displayName }}</option> } }
          </select>
        </section>

        @if (selectedSeller(); as seller) {
          @if (metrics(); as metrics) {
            <section class="hero-panel mb-4">
              <div class="row align-items-center g-4">
                <div class="col-lg-7">
                  <h2>{{ seller.displayName }}</h2>
                  <p>Resumen de décimos asignados en la campaña de demostración. Las operaciones son simuladas y se almacenan localmente.</p>
                  <app-progress-bar [value]="metrics.salePercentage" label="Porcentaje vendido" />
                </div>
                <div class="col-lg-5">
                  <div class="row g-2 text-center">
                    <div class="col-4"><div class="card-soft"><strong class="fs-4">{{ metrics.assignedTickets }}</strong><div class="small">asignados</div></div></div>
                    <div class="col-4"><div class="card-soft"><strong class="fs-4">{{ metrics.soldTickets }}</strong><div class="small">vendidos</div></div></div>
                    <div class="col-4"><div class="card-soft"><strong class="fs-4">{{ metrics.availableTickets }}</strong><div class="small">disponibles</div></div></div>
                  </div>
                </div>
              </div>
            </section>
          }

          <section class="section-card">
            <h2>Décimos asignados</h2>
            @if (tickets().length > 0) {
              <div class="ticket-grid">
                @for (ticket of tickets(); track ticket.id) {
                  <app-ticket-card [ticket]="ticket" [seriesLabel]="seriesLabel(ticket.seriesId)" [sellerName]="seller.displayName" (action)="perform(ticket.id, $event)" />
                }
              </div>
            } @else {
              <div class="alert alert-light border mb-0">Este vendedor no tiene décimos actualmente asignados.</div>
            }
          </section>
        } @else {
          <div class="alert alert-light border">No hay vendedores activos disponibles para la simulación.</div>
        }
      }
    </div>
  `
})
export class SellerPortalComponent {
  readonly store = inject(LotteryStoreService);
  readonly selectedSellerId = signal('');

  readonly selectedSeller = computed(() => {
    const sellers = this.store.state()?.sellers.filter((seller) => seller.active) ?? [];
    return sellers.find((seller) => seller.id === this.selectedSellerId()) ?? sellers[0];
  });

  readonly tickets = computed(() => {
    const seller = this.selectedSeller();
    return this.store.state()?.tickets.filter((ticket) => ticket.assignedSellerId === seller?.id) ?? [];
  });

  readonly metrics = computed(() => {
    const state = this.store.state();
    const seller = this.selectedSeller();
    return state && seller ? calculateSellerMetrics(state, seller.id) : null;
  });

  perform(ticketId: string, action: TicketAction): void {
    if (action === 'sell') this.store.sellTicket(ticketId);
    if (action === 'reverse') this.store.reverseSale(ticketId);
    if (action === 'return') this.store.returnTicket(ticketId);
  }

  seriesLabel(seriesId: string): string {
    const state = this.store.state();
    return state ? seriesLabel(state, seriesId) : '';
  }

  asInput(event: Event): HTMLInputElement | HTMLSelectElement {
    return event.target as HTMLInputElement | HTMLSelectElement;
  }
}
