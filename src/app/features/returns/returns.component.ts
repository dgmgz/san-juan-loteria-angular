import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { seriesLabel } from '../../core/services/lottery-engine';
import { LotteryStoreService } from '../../core/services/lottery-store.service';
import { StatusBadgeComponent } from '../../shared/components/status-badge.component';

@Component({
  standalone: true,
  imports: [RouterLink, DatePipe, StatusBadgeComponent],
  template: `
    <div class="page-shell">
      <div class="d-flex justify-content-between align-items-end flex-wrap gap-2 mb-4">
        <div>
          <p class="text-muted-sj mb-1">Área de gestión</p>
          <h1>Devoluciones y reasignaciones</h1>
        </div>
        <a routerLink="/tutorial/servicios-inyeccion" class="btn btn-sj-outline">¿Cómo funciona en Angular?</a>
      </div>

      @if (store.state(); as state) {
        <section class="section-card mb-4">
          <h2>Décimos devueltos</h2>
          <p>Los décimos devueltos no cuentan como asignados, pero conservan trazabilidad en el historial de operaciones.</p>
          <div class="row g-2 align-items-end mb-3">
            <div class="col-md-6">
              <label class="form-label" for="target-seller">Vendedor de destino</label>
              <select id="target-seller" class="form-select" [value]="effectiveTargetSellerId()" (change)="targetSellerId.set(asInput($event).value)">
                @for (seller of state.sellers; track seller.id) { @if (seller.active) { <option [value]="seller.id">{{ seller.displayName }}</option> } }
              </select>
            </div>
          </div>
          <div class="table-responsive">
            <table class="table align-middle">
              <thead><tr><th>Décimo</th><th>Estado</th><th>Procedencia</th><th>Devuelto</th><th></th></tr></thead>
              <tbody>
                @for (ticket of returnedTickets(); track ticket.id) {
                  <tr>
                    <td>{{ seriesLabel(ticket.seriesId) }}, fracción {{ ticket.fractionNumber }}</td>
                    <td><app-status-badge [status]="ticket.status" /></td>
                    <td>{{ sellerName(ticket.returnedFromSellerId) }}</td>
                    <td>{{ ticket.returnedAt | date:'dd/MM/yyyy HH:mm' }}</td>
                    <td class="text-end"><button type="button" class="btn btn-sm btn-sj-primary" [disabled]="!effectiveTargetSellerId()" (click)="reassign(ticket.id)">Reasignar</button></td>
                  </tr>
                } @empty {
                  <tr><td colspan="5" class="text-center py-4">No hay décimos devueltos pendientes de reasignación.</td></tr>
                }
              </tbody>
            </table>
          </div>
        </section>

        <section class="section-card">
          <h2>Décimos disponibles asignados</h2>
          <p>También puedes reasignar un décimo disponible sin pasar por una devolución. Los vendidos no aparecen porque la regla de negocio exige revertir primero la venta.</p>
          <div class="table-responsive">
            <table class="table table-striped align-middle">
              <thead><tr><th>Décimo</th><th>Vendedor actual</th><th>Estado</th><th></th></tr></thead>
              <tbody>
                @for (ticket of availableTickets(); track ticket.id) {
                  <tr>
                    <td>{{ seriesLabel(ticket.seriesId) }}, fracción {{ ticket.fractionNumber }}</td>
                    <td>{{ sellerName(ticket.assignedSellerId) }}</td>
                    <td><app-status-badge [status]="ticket.status" /></td>
                    <td class="text-end"><button type="button" class="btn btn-sm btn-outline-primary" [disabled]="!effectiveTargetSellerId() || ticket.assignedSellerId === effectiveTargetSellerId()" (click)="reassign(ticket.id)">Reasignar</button></td>
                  </tr>
                } @empty {
                  <tr><td colspan="4" class="text-center py-4">No hay décimos disponibles asignados.</td></tr>
                }
              </tbody>
            </table>
          </div>
        </section>
      }
    </div>
  `
})
export class ReturnsComponent {
  readonly store = inject(LotteryStoreService);
  readonly targetSellerId = signal('');

  readonly returnedTickets = computed(() => this.store.state()?.tickets.filter((ticket) => ticket.status === 'returned') ?? []);
  readonly availableTickets = computed(() => this.store.state()?.tickets.filter((ticket) => ticket.status === 'available').slice(0, 80) ?? []);
  readonly effectiveTargetSellerId = computed(() => this.targetSellerId() || this.store.state()?.sellers.find((seller) => seller.active)?.id || '');

  reassign(ticketId: string): void {
    this.store.reassignTicket(ticketId, this.effectiveTargetSellerId());
  }

  seriesLabel(seriesId: string): string {
    const state = this.store.state();
    return state ? seriesLabel(state, seriesId) : '';
  }

  sellerName(sellerId?: string): string {
    return sellerId ? this.store.sellerById(sellerId)?.displayName ?? 'Vendedor desconocido' : 'Sin procedencia registrada';
  }

  asInput(event: Event): HTMLInputElement | HTMLSelectElement {
    return event.target as HTMLInputElement | HTMLSelectElement;
  }
}
