import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LotteryTicket } from '../../core/models/lottery.models';
import { seriesLabel } from '../../core/services/lottery-engine';
import { LotteryStoreService } from '../../core/services/lottery-store.service';
import { TicketAction, TicketCardComponent } from '../../shared/components/ticket-card.component';

@Component({
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DecimalPipe, TicketCardComponent],
  template: `
    <div class="page-shell">
      <div class="d-flex justify-content-between align-items-end flex-wrap gap-2 mb-4">
        <div>
          <p class="text-muted-sj mb-1">Área de gestión</p>
          <h1>Registro de ventas simuladas</h1>
          <p class="mb-0">Solo pueden venderse décimos asignados y disponibles.</p>
        </div>
        <a routerLink="/tutorial/data-binding" class="btn btn-sj-outline">¿Cómo funciona en Angular?</a>
      </div>

      @if (store.state(); as state) {
        @if (store.metrics(); as metrics) {
          <div class="row g-3 mb-4 text-center">
            <div class="col-md-3"><div class="card-soft"><strong class="fs-4">{{ metrics.soldTickets }}</strong><div class="small">vendidos</div></div></div>
            <div class="col-md-3"><div class="card-soft"><strong class="fs-4">{{ metrics.availableTickets }}</strong><div class="small">disponibles asignados</div></div></div>
            <div class="col-md-3"><div class="card-soft"><strong class="fs-4">{{ metrics.salePercentage | number:'1.0-1' }}%</strong><div class="small">porcentaje</div></div></div>
            <div class="col-md-3"><div class="card-soft"><strong class="fs-4">{{ metrics.soldAmount | currency:'EUR' }}</strong><div class="small">importe simulado</div></div></div>
          </div>
        }

        <section class="section-card mb-3">
          <div class="row g-2">
            <div class="col-md-5">
              <label class="form-label" for="ticket-query">Buscar por serie o fracción</label>
              <input id="ticket-query" class="form-control" placeholder="Ejemplo: 1 o 10" [value]="query()" (input)="query.set(asInput($event).value)">
            </div>
            <div class="col-md-4">
              <label class="form-label" for="seller-filter">Vendedor</label>
              <select id="seller-filter" class="form-select" [value]="sellerFilter()" (change)="sellerFilter.set(asInput($event).value)">
                <option value="all">Todos</option>
                @for (seller of state.sellers; track seller.id) { <option [value]="seller.id">{{ seller.displayName }}</option> }
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label" for="sales-filter">Estado</label>
              <select id="sales-filter" class="form-select" [value]="mode()" (change)="mode.set(asInput($event).value)">
                <option value="assigned">Asignados</option>
                <option value="available">Disponibles para vender</option>
                <option value="sold">Vendidos</option>
              </select>
            </div>
          </div>
        </section>

        @if (visibleTickets().length > 0) {
          <div class="ticket-grid">
            @for (ticket of visibleTickets(); track ticket.id) {
              <app-ticket-card
                [ticket]="ticket"
                [seriesLabel]="seriesLabel(ticket.seriesId)"
                [sellerName]="sellerName(ticket.assignedSellerId)"
                (action)="perform(ticket, $event)" />
            }
          </div>
        } @else {
          <div class="alert alert-light border">No hay décimos que coincidan con los filtros seleccionados.</div>
        }
      }
    </div>
  `
})
export class SalesComponent {
  readonly store = inject(LotteryStoreService);
  readonly query = signal('');
  readonly sellerFilter = signal('all');
  readonly mode = signal('assigned');

  readonly visibleTickets = computed(() => {
    const state = this.store.state();
    if (!state) return [];
    return state.tickets.filter((ticket) => {
      if (!ticket.assignedSellerId) return false;
      if (this.sellerFilter() !== 'all' && ticket.assignedSellerId !== this.sellerFilter()) return false;
      if (this.mode() === 'available' && ticket.status !== 'available') return false;
      if (this.mode() === 'sold' && ticket.status !== 'sold') return false;
      if (!['available', 'sold'].includes(ticket.status)) return false;
      const q = this.query().trim();
      if (!q) return true;
      const series = state.series.find((item) => item.id === ticket.seriesId)?.seriesNumber ?? 0;
      return String(series).includes(q) || String(ticket.fractionNumber) === q;
    }).sort((a, b) => a.id.localeCompare(b.id));
  });

  perform(ticket: LotteryTicket, action: TicketAction): void {
    if (action === 'sell') this.store.sellTicket(ticket.id);
    if (action === 'reverse') this.store.reverseSale(ticket.id);
    if (action === 'return') this.store.returnTicket(ticket.id);
  }

  seriesLabel(seriesId: string): string {
    const state = this.store.state();
    return state ? seriesLabel(state, seriesId) : '';
  }

  sellerName(sellerId?: string): string {
    return sellerId ? this.store.sellerById(sellerId)?.displayName ?? 'Vendedor desconocido' : '';
  }

  asInput(event: Event): HTMLInputElement | HTMLSelectElement {
    return event.target as HTMLInputElement | HTMLSelectElement;
  }
}
