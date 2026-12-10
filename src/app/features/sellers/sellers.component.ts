import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SELLER_TYPE_LABELS, Seller, SellerType } from '../../core/models/lottery.models';
import { calculateSellerMetrics } from '../../core/services/lottery-engine';
import { LotteryStoreService } from '../../core/services/lottery-store.service';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CurrencyPipe, DecimalPipe],
  template: `
    <div class="page-shell">
      <div class="d-flex justify-content-between align-items-end flex-wrap gap-2 mb-4">
        <div>
          <p class="text-muted-sj mb-1">Área de gestión</p>
          <h1>Gestión de vendedores</h1>
        </div>
        <a routerLink="/tutorial/formularios-validacion" class="btn btn-sj-outline">¿Cómo funciona en Angular?</a>
      </div>

      <div class="row g-4">
        <div class="col-xl-8">
          <section class="section-card">
            <div class="row g-2 align-items-end mb-3">
              <div class="col-md-5">
                <label class="form-label" for="seller-search">Buscar por nombre</label>
                <input id="seller-search" class="form-control" [value]="query()" (input)="query.set(asInput($event).value)" placeholder="Nombre ficticio">
              </div>
              <div class="col-md-3">
                <label class="form-label" for="seller-type">Tipo</label>
                <select id="seller-type" class="form-select" [value]="typeFilter()" (change)="typeFilter.set(asInput($event).value)">
                  <option value="all">Todos</option>
                  @for (type of sellerTypes; track type) { <option [value]="type">{{ labels[type] }}</option> }
                </select>
              </div>
              <div class="col-md-4">
                <label class="form-label" for="seller-sort">Ordenar</label>
                <select id="seller-sort" class="form-select" [value]="sortMode()" (change)="sortMode.set(asInput($event).value)">
                  <option value="name">Nombre</option>
                  <option value="sold">Décimos vendidos</option>
                  <option value="percentage">Porcentaje de venta</option>
                </select>
              </div>
            </div>

            <div class="table-responsive">
              <table class="table table-striped align-middle">
                <thead><tr><th>Vendedor</th><th>Tipo</th><th>Estado</th><th class="text-end">Asign.</th><th class="text-end">Vend.</th><th class="text-end">Disp.</th><th class="text-end">Dev. hist.</th><th class="text-end">%</th><th></th></tr></thead>
                <tbody>
                  @for (seller of filteredSellers(); track seller.id) {
                    <tr>
                      <td><strong>{{ seller.displayName }}</strong><div class="small text-muted-sj">{{ seller.notes }}</div></td>
                      <td>{{ labels[seller.type] }}</td>
                      <td><span class="badge" [class.text-bg-success]="seller.active" [class.text-bg-secondary]="!seller.active">{{ seller.active ? 'Activo' : 'Inactivo' }}</span></td>
                      <td class="text-end">{{ metricsFor(seller.id).assignedTickets }}</td>
                      <td class="text-end">{{ metricsFor(seller.id).soldTickets }}</td>
                      <td class="text-end">{{ metricsFor(seller.id).availableTickets }}</td>
                      <td class="text-end">{{ metricsFor(seller.id).returnedTickets }}</td>
                      <td class="text-end">{{ metricsFor(seller.id).salePercentage | number:'1.0-1' }}%</td>
                      <td class="text-end"><button type="button" class="btn btn-sm btn-outline-primary" (click)="selectSeller(seller)">Editar</button></td>
                    </tr>
                  } @empty {
                    <tr><td colspan="9" class="text-center py-4">No hay vendedores que coincidan con los filtros.</td></tr>
                  }
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div class="col-xl-4">
          <section class="section-card mb-3">
            <h2>Crear vendedor ficticio</h2>
            <form [formGroup]="createForm" (ngSubmit)="createSeller()" class="vstack gap-3">
              <div>
                <label class="form-label" for="new-name">Nombre visible</label>
                <input id="new-name" class="form-control" formControlName="displayName" placeholder="Persona o entidad ficticia">
                @if (createForm.controls.displayName.invalid && createForm.controls.displayName.touched) { <div class="form-text text-danger">Introduce al menos 3 caracteres.</div> }
              </div>
              <div>
                <label class="form-label" for="new-type">Tipo</label>
                <select id="new-type" class="form-select" formControlName="type">
                  @for (type of sellerTypes; track type) { <option [value]="type">{{ labels[type] }}</option> }
                </select>
              </div>
              <div>
                <label class="form-label" for="new-notes">Notas</label>
                <textarea id="new-notes" class="form-control" rows="2" formControlName="notes"></textarea>
              </div>
              <button type="submit" class="btn btn-sj-primary" [disabled]="createForm.invalid">Crear vendedor</button>
            </form>
          </section>

          @if (selectedSeller(); as seller) {
            <section class="section-card">
              <h2>Editar {{ seller.displayName }}</h2>
              <form [formGroup]="editForm" (ngSubmit)="saveSeller()" class="vstack gap-3">
                <div>
                  <label class="form-label" for="edit-name">Nombre visible</label>
                  <input id="edit-name" class="form-control" formControlName="displayName">
                </div>
                <div>
                  <label class="form-label" for="edit-type">Tipo</label>
                  <select id="edit-type" class="form-select" formControlName="type">
                    @for (type of sellerTypes; track type) { <option [value]="type">{{ labels[type] }}</option> }
                  </select>
                </div>
                <div>
                  <label class="form-label" for="edit-notes">Notas</label>
                  <textarea id="edit-notes" class="form-control" rows="3" formControlName="notes"></textarea>
                </div>
                <div class="d-flex flex-wrap gap-2">
                  <button type="submit" class="btn btn-sj-primary" [disabled]="editForm.invalid">Guardar</button>
                  <button type="button" class="btn btn-outline-secondary" (click)="toggleActive(seller)">{{ seller.active ? 'Desactivar' : 'Activar' }}</button>
                  <button type="button" class="btn btn-outline-dark" (click)="selectedSeller.set(null)">Cancelar</button>
                </div>
              </form>
              <hr>
              <h3 class="h5">Indicadores</h3>
              <p class="mb-1">Vendido simulado: <strong>{{ metricsFor(seller.id).soldAmount | currency:'EUR' }}</strong></p>
              <p class="mb-0">Recargo generado: <strong>{{ metricsFor(seller.id).generatedSurcharge | currency:'EUR' }}</strong></p>
            </section>
          }
        </div>
      </div>
    </div>
  `
})
export class SellersComponent {
  readonly store = inject(LotteryStoreService);
  private readonly fb = inject(FormBuilder);
  readonly labels = SELLER_TYPE_LABELS;
  readonly sellerTypes: SellerType[] = ['member', 'establishment', 'collaborator'];
  readonly query = signal('');
  readonly typeFilter = signal('all');
  readonly sortMode = signal('name');
  readonly selectedSeller = signal<Seller | null>(null);

  readonly createForm = this.fb.nonNullable.group({
    displayName: ['', [Validators.required, Validators.minLength(3)]],
    type: this.fb.nonNullable.control<SellerType>('member'),
    notes: ['']
  });

  readonly editForm = this.fb.nonNullable.group({
    displayName: ['', [Validators.required, Validators.minLength(3)]],
    type: this.fb.nonNullable.control<SellerType>('member'),
    notes: ['']
  });

  readonly filteredSellers = computed(() => {
    const state = this.store.state();
    if (!state) return [];
    const normalizedQuery = this.query().trim().toLowerCase();
    const rows = state.sellers.filter((seller) => {
      const matchesName = seller.displayName.toLowerCase().includes(normalizedQuery);
      const matchesType = this.typeFilter() === 'all' || seller.type === this.typeFilter();
      return matchesName && matchesType;
    });
    return rows.sort((a, b) => {
      if (this.sortMode() === 'sold') return calculateSellerMetrics(state, b.id).soldTickets - calculateSellerMetrics(state, a.id).soldTickets;
      if (this.sortMode() === 'percentage') return calculateSellerMetrics(state, b.id).salePercentage - calculateSellerMetrics(state, a.id).salePercentage;
      return a.displayName.localeCompare(b.displayName);
    });
  });

  metricsFor(sellerId: string) {
    const state = this.store.state();
    return state ? calculateSellerMetrics(state, sellerId) : { assignedTickets: 0, soldTickets: 0, availableTickets: 0, returnedTickets: 0, salePercentage: 0, soldAmount: 0, generatedSurcharge: 0, sellerId };
  }

  selectSeller(seller: Seller): void {
    this.selectedSeller.set(seller);
    this.editForm.patchValue({ displayName: seller.displayName, type: seller.type, notes: seller.notes ?? '' });
  }

  createSeller(): void {
    if (this.createForm.invalid) return;
    const raw = this.createForm.getRawValue();
    const result = this.store.addSeller({ displayName: raw.displayName, type: raw.type, active: true, notes: raw.notes.trim() || 'Vendedor ficticio creado en la demostración.' });
    if (result.ok) this.createForm.reset({ displayName: '', type: 'member', notes: '' });
  }

  saveSeller(): void {
    const seller = this.selectedSeller();
    if (!seller || this.editForm.invalid) return;
    const raw = this.editForm.getRawValue();
    const result = this.store.updateSeller(seller.id, { displayName: raw.displayName, type: raw.type, notes: raw.notes });
    if (result.ok) this.selectedSeller.set(null);
  }

  toggleActive(seller: Seller): void {
    const result = this.store.updateSeller(seller.id, { active: !seller.active });
    if (result.ok) this.selectedSeller.set(null);
  }

  asInput(event: Event): HTMLInputElement | HTMLSelectElement {
    return event.target as HTMLInputElement | HTMLSelectElement;
  }
}
