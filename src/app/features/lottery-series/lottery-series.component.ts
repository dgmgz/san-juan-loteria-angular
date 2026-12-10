import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LotteryTicket, TICKET_STATUS_LABELS, TicketStatus } from '../../core/models/lottery.models';
import { ticketsInSeries } from '../../core/services/lottery-engine';
import { LotteryStoreService } from '../../core/services/lottery-store.service';
import { StatusBadgeComponent } from '../../shared/components/status-badge.component';

@Component({
  standalone: true,
  imports: [RouterLink, StatusBadgeComponent],
  template: `
    <div class="page-shell">
      <div class="d-flex justify-content-between align-items-end flex-wrap gap-2 mb-4">
        <div>
          <p class="text-muted-sj mb-1">Área de gestión</p>
          <h1>Series y décimos</h1>
          <p class="mb-0">Selecciona décimos sin asignar o devueltos para realizar una asignación.</p>
        </div>
        <a routerLink="/tutorial/templates-control-flujo" class="btn btn-sj-outline">¿Cómo funciona en Angular?</a>
      </div>

      @if (store.state(); as state) {
        <section class="section-card mb-3">
          <div class="row g-2 align-items-end">
            <div class="col-md-3">
              <label class="form-label" for="series-query">Buscar serie</label>
              <input id="series-query" class="form-control" inputmode="numeric" placeholder="Número de serie" [value]="query()" (input)="query.set(asInput($event).value)">
            </div>
            <div class="col-md-3">
              <label class="form-label" for="seller-filter">Vendedor</label>
              <select id="seller-filter" class="form-select" [value]="sellerFilter()" (change)="sellerFilter.set(asInput($event).value)">
                <option value="all">Todos</option>
                @for (seller of state.sellers; track seller.id) { <option [value]="seller.id">{{ seller.displayName }}</option> }
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label" for="status-filter">Estado</label>
              <select id="status-filter" class="form-select" [value]="statusFilter()" (change)="statusFilter.set(asInput($event).value)">
                <option value="all">Todos</option>
                @for (status of ticketStatuses; track status) { <option [value]="status">{{ statusLabels[status] }}</option> }
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label" for="assign-seller">Asignar selección a</label>
              <div class="input-group">
                <select id="assign-seller" class="form-select" [value]="effectiveTargetSellerId()" (change)="targetSellerId.set(asInput($event).value)">
                  @for (seller of activeSellers(); track seller.id) { <option [value]="seller.id">{{ seller.displayName }}</option> }
                </select>
                <button type="button" class="btn btn-sj-primary" [disabled]="selectedIds().size === 0" (click)="assignSelection()">Asignar</button>
              </div>
            </div>
          </div>
          <p class="small text-muted-sj mt-2 mb-0">{{ selectedIds().size }} décimos seleccionados. Los vendidos quedan bloqueados hasta revertir la venta.</p>
        </section>

        <div class="accordion" id="seriesAccordion">
          @for (series of visibleSeries(); track series.id) {
            <section class="section-card mb-3">
              <button type="button" class="btn btn-link text-decoration-none p-0 w-100 text-start" (click)="toggleSeries(series.id)" [attr.aria-expanded]="expandedSeriesId() === series.id">
                <div class="d-flex flex-column flex-md-row justify-content-between gap-2">
                  <h2 class="h4 mb-0">Serie {{ series.seriesNumber }}</h2>
                  <span class="small text-muted-sj">{{ summaryForSeries(series.id) }}</span>
                </div>
              </button>

              @if (expandedSeriesId() === series.id) {
                <div class="d-flex flex-wrap gap-2 my-3">
                  <button type="button" class="btn btn-sm btn-outline-primary" (click)="selectAvailableSeries(series.id)">Seleccionar asignables de la serie</button>
                  <button type="button" class="btn btn-sm btn-outline-secondary" (click)="clearSeriesSelection(series.id)">Quitar selección</button>
                </div>
                <div class="row row-cols-2 row-cols-md-5 g-2">
                  @for (ticket of filteredTickets(series.id); track ticket.id) {
                    <div class="col">
                      <article class="ticket-card h-100" [class.sold]="ticket.status === 'sold'" [class.available]="ticket.status === 'available'" [class.returned]="ticket.status === 'returned'" [class.unassigned]="ticket.status === 'unassigned'">
                        <div class="form-check">
                          <input class="form-check-input" type="checkbox" [id]="ticket.id" [checked]="selectedIds().has(ticket.id)" [disabled]="!isAssignable(ticket)" (change)="toggleTicket(ticket.id)">
                          <label class="form-check-label" [for]="ticket.id"><strong>Fracción {{ ticket.fractionNumber }}</strong></label>
                        </div>
                        <div class="mt-2"><app-status-badge [status]="ticket.status" /></div>
                        <div class="small text-muted-sj mt-2">{{ sellerName(ticket.assignedSellerId) }}</div>
                      </article>
                    </div>
                  } @empty {
                    <div class="col-12"><div class="alert alert-light border mb-0">No hay décimos de esta serie que coincidan con los filtros.</div></div>
                  }
                </div>
              }
            </section>
          } @empty {
            <div class="alert alert-light border">No existen series que coincidan con la búsqueda.</div>
          }
        </div>
      }
    </div>
  `
})
export class LotterySeriesComponent {
  readonly store = inject(LotteryStoreService);
  readonly query = signal('');
  readonly sellerFilter = signal('all');
  readonly statusFilter = signal('all');
  readonly targetSellerId = signal('');
  readonly expandedSeriesId = signal('');
  readonly selectedIds = signal<Set<string>>(new Set());
  readonly statusLabels = TICKET_STATUS_LABELS;
  readonly ticketStatuses: TicketStatus[] = ['unassigned', 'available', 'sold', 'returned'];

  readonly activeSellers = computed(() => this.store.state()?.sellers.filter((seller) => seller.active) ?? []);
  readonly effectiveTargetSellerId = computed(() => this.targetSellerId() || this.activeSellers()[0]?.id || '');

  readonly visibleSeries = computed(() => {
    const state = this.store.state();
    if (!state) return [];
    return state.series.filter((series) => {
      const matchesQuery = this.query().trim() === '' || String(series.seriesNumber).includes(this.query().trim());
      if (!matchesQuery) return false;
      return ticketsInSeries(state, series.id).some((ticket) => this.ticketMatches(ticket));
    });
  });

  toggleSeries(id: string): void {
    this.expandedSeriesId.update((current) => current === id ? '' : id);
  }

  filteredTickets(seriesId: string): LotteryTicket[] {
    const state = this.store.state();
    if (!state) return [];
    return ticketsInSeries(state, seriesId).filter((ticket) => this.ticketMatches(ticket));
  }

  summaryForSeries(seriesId: string): string {
    const tickets = this.filteredTickets(seriesId);
    const sold = tickets.filter((ticket) => ticket.status === 'sold').length;
    const available = tickets.filter((ticket) => ticket.status === 'available').length;
    const unassigned = tickets.filter((ticket) => ticket.status === 'unassigned').length;
    const returned = tickets.filter((ticket) => ticket.status === 'returned').length;
    return `${sold} vendidos · ${available} disponibles · ${unassigned} sin asignar · ${returned} devueltos`;
  }

  isAssignable(ticket: LotteryTicket): boolean {
    return ['unassigned', 'returned'].includes(ticket.status);
  }

  toggleTicket(ticketId: string): void {
    this.selectedIds.update((selected) => {
      const next = new Set(selected);
      if (next.has(ticketId)) next.delete(ticketId); else next.add(ticketId);
      return next;
    });
  }

  selectAvailableSeries(seriesId: string): void {
    const state = this.store.state();
    if (!state) return;
    const ids = ticketsInSeries(state, seriesId).filter((ticket) => this.isAssignable(ticket)).map((ticket) => ticket.id);
    this.selectedIds.update((selected) => new Set([...selected, ...ids]));
  }

  clearSeriesSelection(seriesId: string): void {
    const state = this.store.state();
    if (!state) return;
    const ids = new Set(ticketsInSeries(state, seriesId).map((ticket) => ticket.id));
    this.selectedIds.update((selected) => new Set([...selected].filter((id) => !ids.has(id))));
  }

  assignSelection(): void {
    const result = this.store.assignTickets(this.effectiveTargetSellerId(), [...this.selectedIds()]);
    if (result.ok) this.selectedIds.set(new Set());
  }

  sellerName(sellerId?: string): string {
    return sellerId ? this.store.sellerById(sellerId)?.displayName ?? 'Vendedor desconocido' : 'Sin vendedor asignado';
  }

  asInput(event: Event): HTMLInputElement | HTMLSelectElement {
    return event.target as HTMLInputElement | HTMLSelectElement;
  }

  private ticketMatches(ticket: LotteryTicket): boolean {
    const sellerMatches = this.sellerFilter() === 'all' || ticket.assignedSellerId === this.sellerFilter();
    const statusMatches = this.statusFilter() === 'all' || ticket.status === this.statusFilter();
    return sellerMatches && statusMatches;
  }
}
