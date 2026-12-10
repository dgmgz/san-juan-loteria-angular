import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OperationType } from '../../core/models/lottery.models';
import { seriesLabel } from '../../core/services/lottery-engine';
import { LotteryStoreService } from '../../core/services/lottery-store.service';

@Component({
  standalone: true,
  imports: [RouterLink, DatePipe],
  template: `
    <div class="page-shell">
      <div class="d-flex justify-content-between align-items-end flex-wrap gap-2 mb-4">
        <div>
          <p class="text-muted-sj mb-1">Área de gestión</p>
          <h1>Historial de operaciones</h1>
        </div>
        <a routerLink="/tutorial/persistencia-localstorage" class="btn btn-sj-outline">¿Cómo funciona en Angular?</a>
      </div>

      @if (store.state(); as state) {
        <section class="section-card mb-3">
          <div class="row g-2">
            <div class="col-md-4">
              <label class="form-label" for="operation-type">Tipo</label>
              <select id="operation-type" class="form-select" [value]="typeFilter()" (change)="typeFilter.set(asInput($event).value)">
                <option value="all">Todas</option>
                @for (type of operationTypes; track type) { <option [value]="type">{{ operationLabels[type] }}</option> }
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label" for="operation-seller">Vendedor</label>
              <select id="operation-seller" class="form-select" [value]="sellerFilter()" (change)="sellerFilter.set(asInput($event).value)">
                <option value="all">Todos</option>
                @for (seller of state.sellers; track seller.id) { <option [value]="seller.id">{{ seller.displayName }}</option> }
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label" for="operation-query">Buscar</label>
              <input id="operation-query" class="form-control" [value]="query()" (input)="query.set(asInput($event).value)" placeholder="Texto de la operación">
            </div>
          </div>
        </section>

        <section class="section-card">
          <div class="table-responsive">
            <table class="table table-striped align-middle">
              <thead><tr><th>Fecha</th><th>Tipo</th><th>Vendedor</th><th>Décimo o serie</th><th>Descripción</th></tr></thead>
              <tbody>
                @for (operation of filteredOperations(); track operation.id) {
                  <tr>
                    <td>{{ operation.timestamp | date:'dd/MM/yyyy HH:mm' }}</td>
                    <td><span class="badge badge-sj">{{ operationLabels[operation.type] }}</span></td>
                    <td>{{ sellerName(operation.sellerId) }}</td>
                    <td>{{ ticketLabel(operation.ticketId) }}</td>
                    <td>{{ operation.description }}</td>
                  </tr>
                } @empty {
                  <tr><td colspan="5" class="text-center py-4">No hay operaciones que coincidan con los filtros.</td></tr>
                }
              </tbody>
            </table>
          </div>
        </section>
      }
    </div>
  `
})
export class OperationsComponent {
  readonly store = inject(LotteryStoreService);
  readonly typeFilter = signal('all');
  readonly sellerFilter = signal('all');
  readonly query = signal('');
  readonly operationTypes: OperationType[] = ['assignment', 'sale', 'sale_reversal', 'return', 'reassignment', 'reset'];
  readonly operationLabels: Record<OperationType, string> = {
    assignment: 'Asignación',
    sale: 'Venta',
    sale_reversal: 'Reversión de venta',
    return: 'Devolución',
    reassignment: 'Reasignación',
    reset: 'Reinicio'
  };

  readonly filteredOperations = computed(() => {
    const operations = this.store.state()?.operations ?? [];
    const q = this.query().trim().toLowerCase();
    return operations.filter((operation) => {
      const typeMatches = this.typeFilter() === 'all' || operation.type === this.typeFilter();
      const sellerMatches = this.sellerFilter() === 'all' || operation.sellerId === this.sellerFilter();
      const queryMatches = !q || operation.description.toLowerCase().includes(q);
      return typeMatches && sellerMatches && queryMatches;
    });
  });

  sellerName(sellerId?: string): string {
    return sellerId ? this.store.sellerById(sellerId)?.displayName ?? 'Vendedor desconocido' : '—';
  }

  ticketLabel(ticketId?: string): string {
    const state = this.store.state();
    if (!state || !ticketId) return '—';
    const ticket = state.tickets.find((item) => item.id === ticketId);
    return ticket ? `${seriesLabel(state, ticket.seriesId)}, fracción ${ticket.fractionNumber}` : ticketId;
  }

  asInput(event: Event): HTMLInputElement | HTMLSelectElement {
    return event.target as HTMLInputElement | HTMLSelectElement;
  }
}
