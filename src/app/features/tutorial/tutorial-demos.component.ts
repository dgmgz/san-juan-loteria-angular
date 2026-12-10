import { CurrencyPipe, DecimalPipe, JsonPipe } from '@angular/common';
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LotteryTicket, SellerType } from '../../core/models/lottery.models';
import { LotteryStoreService } from '../../core/services/lottery-store.service';
import { KpiCardComponent } from '../../shared/components/kpi-card.component';
import { TicketCardComponent } from '../../shared/components/ticket-card.component';

@Component({
  selector: 'app-tutorial-demos',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CurrencyPipe, DecimalPipe, JsonPipe, KpiCardComponent, TicketCardComponent],
  template: `
    @switch (demo()) {
      @case ('binding') {
        <div class="demo-panel">
          <h3>Demo: interpolación y property binding</h3>
          <label class="form-label" for="demo-campaign">Nombre de campaña ficticia</label>
          <input id="demo-campaign" class="form-control" [value]="campaignName()" (input)="campaignName.set(asInput($event).value)">
          <div class="card-soft mt-3">
            <span class="text-muted-sj">Resultado interpolado:</span>
            <strong class="d-block fs-4">{{ campaignName() }} · número {{ demoNumber() }}</strong>
            <button type="button" class="btn btn-sm btn-sj-primary mt-2" [disabled]="campaignName().length < 3">Botón habilitado por property binding</button>
          </div>
          <hr>
          <h3>Demo complementaria: event binding</h3>
          <p>Pulsa el botón para cambiar el estado de un décimo aislado.</p>
          <button type="button" class="btn btn-sj-primary" (click)="eventTicketSold.set(!eventTicketSold())">
            {{ eventTicketSold() ? 'Revertir venta de prueba' : 'Vender décimo de prueba' }}
          </button>
          <span class="badge ms-2" [class.text-bg-success]="eventTicketSold()" [class.text-bg-secondary]="!eventTicketSold()">{{ eventTicketSold() ? 'Vendido' : 'Disponible' }}</span>
        </div>
      }
      @case ('event') {
        <div class="demo-panel">
          <h3>Demo: event binding</h3>
          <p>Pulsa el botón para alternar un estado aislado de demostración.</p>
          <button type="button" class="btn btn-sj-primary" (click)="eventTicketSold.set(!eventTicketSold())">
            {{ eventTicketSold() ? 'Revertir venta de prueba' : 'Vender décimo de prueba' }}
          </button>
          <span class="badge ms-2" [class.text-bg-success]="eventTicketSold()" [class.text-bg-secondary]="!eventTicketSold()">{{ eventTicketSold() ? 'Vendido' : 'Disponible' }}</span>
        </div>
      }
      @case ('flow') {
        <div class="demo-panel">
          <h3>Demo: control de flujo</h3>
          <label class="form-label" for="demo-type">Filtrar por tipo</label>
          <select id="demo-type" class="form-select mb-3" [value]="flowType()" (change)="flowType.set(asInput($event).value)">
            <option value="all">Todos</option><option value="member">Cofrade</option><option value="establishment">Establecimiento</option><option value="collaborator">Colaborador</option>
          </select>
          <ul class="list-group">
            @for (seller of filteredDemoSellers(); track seller.name) { <li class="list-group-item">{{ seller.name }} · {{ seller.type }}</li> } @empty { <li class="list-group-item">No hay resultados.</li> }
          </ul>
        </div>
      }
      @case ('components') {
        <div class="demo-panel">
          <h3>Demo: componente KPI reutilizable</h3>
          <div class="row g-2">
            <div class="col-md-4"><app-kpi-card label="Décimos" value="600" icon="bi-collection" /></div>
            <div class="col-md-4"><app-kpi-card label="Series" value="60" icon="bi-grid" /></div>
            <div class="col-md-4"><app-kpi-card label="Vendedores" value="6" icon="bi-people" /></div>
          </div>
        </div>
      }
      @case ('communication') {
        <div class="demo-panel">
          <h3>Demo: comunicación hijo → padre</h3>
          <div class="row align-items-start g-3">
            <div class="col-md-4"><app-ticket-card [ticket]="communicationTicket()" seriesLabel="Serie demo" sellerName="Vendedor demo" (action)="handleCommunication()" /></div>
            <div class="col-md-8"><div class="card-soft"><strong>Eventos recibidos por el padre: {{ childEvents() }}</strong><p class="mb-0 small">El hijo emite un output; el padre decide cómo cambiar el estado.</p></div></div>
          </div>
        </div>
      }
      @case ('services') {
        <div class="demo-panel">
          <h3>Demo: servicio compartido e inyección</h3>
          <p>Esta demo lee el mismo <code>LotteryStoreService</code> que utilizan el panel, ventas y portal. Al vender un décimo en la aplicación, estos valores cambian sin duplicar la lógica.</p>
          @if (store.metrics(); as metrics) {
            <div class="row g-2 text-center">
              <div class="col-md-4"><div class="card-soft"><strong>{{ metrics.totalTickets }}</strong><div class="small">décimos en el servicio</div></div></div>
              <div class="col-md-4"><div class="card-soft"><strong>{{ metrics.soldTickets }}</strong><div class="small">vendidos simulados</div></div></div>
              <div class="col-md-4"><div class="card-soft"><strong>{{ metrics.soldAmount | currency:'EUR' }}</strong><div class="small">importe calculado</div></div></div>
            </div>
          }
          <a routerLink="/ventas" class="btn btn-sm btn-sj-outline mt-3">Abrir ventas y comprobarlo</a>
        </div>
      }
      @case ('signals') {
        <div class="demo-panel">
          <h3>Demo: Signals con una serie de 10 décimos</h3>
          <div class="row row-cols-2 row-cols-md-5 g-2 mb-3">
            @for (sold of signalTickets(); track $index) {
              <div class="col"><button type="button" class="btn w-100" [class.btn-success]="sold" [class.btn-outline-secondary]="!sold" (click)="toggleSignalTicket($index)">Décimo {{ $index + 1 }}<br><small>{{ sold ? 'Vendido' : 'Disponible' }}</small></button></div>
            }
          </div>
          <div class="row g-2 text-center">
            <div class="col-md-2"><div class="card-soft"><strong>10</strong><div class="small">asignados</div></div></div>
            <div class="col-md-2"><div class="card-soft"><strong>{{ signalSold() }}</strong><div class="small">vendidos</div></div></div>
            <div class="col-md-2"><div class="card-soft"><strong>{{ signalAvailable() }}</strong><div class="small">disponibles</div></div></div>
            <div class="col-md-2"><div class="card-soft"><strong>{{ signalPercentage() | number:'1.0-0' }}%</strong><div class="small">porcentaje</div></div></div>
            <div class="col-md-2"><div class="card-soft"><strong>{{ signalAmount() | currency:'EUR' }}</strong><div class="small">importe</div></div></div>
            <div class="col-md-2"><div class="card-soft"><strong>{{ signalSurcharge() | currency:'EUR' }}</strong><div class="small">recargo</div></div></div>
          </div>
          <button type="button" class="btn btn-sm btn-outline-secondary mt-3" (click)="resetSignalDemo()">Reiniciar demo</button>
        </div>
      }
      @case ('forms') {
        <div class="demo-panel">
          <h3>Demo: formulario reactivo validado</h3>
          <form [formGroup]="sellerForm" (ngSubmit)="submitDemoSeller()" class="row g-2 align-items-end">
            <div class="col-md-5"><label class="form-label" for="demo-seller-name">Nombre ficticio</label><input id="demo-seller-name" class="form-control" formControlName="name"></div>
            <div class="col-md-4"><label class="form-label" for="demo-seller-type">Tipo</label><select id="demo-seller-type" class="form-select" formControlName="type"><option value="member">Cofrade</option><option value="establishment">Establecimiento</option><option value="collaborator">Colaborador</option></select></div>
            <div class="col-md-3"><button class="btn btn-sj-primary w-100" type="submit" [disabled]="sellerForm.invalid">Crear</button></div>
          </form>
          @if (sellerForm.controls.name.invalid && sellerForm.controls.name.touched) { <div class="small text-danger mt-1">Introduce al menos 3 caracteres.</div> }
          @if (createdDemoSellers().length > 0) { <ul class="mt-3 mb-0">@for (seller of createdDemoSellers(); track seller) { <li>{{ seller }}</li> }</ul> }
        </div>
      }
      @case ('routing') {
        <div class="demo-panel">
          <h3>Demo: routing</h3>
          <p>Estos enlaces utilizan <code>routerLink</code> y cambian la vista sin recargar la aplicación.</p>
          <div class="d-flex flex-wrap gap-2"><a class="btn btn-sm btn-outline-primary" routerLink="/dashboard">Panel</a><a class="btn btn-sm btn-outline-primary" routerLink="/vendedores">Vendedores</a><a class="btn btn-sm btn-outline-primary" routerLink="/series">Series</a><a class="btn btn-sm btn-outline-primary" routerLink="/tutorial">Índice del tutorial</a></div>
        </div>
      }
      @case ('json') {
        <div class="demo-panel">
          <h3>Demo: JSON, HttpClient y transformación en interfaz</h3>
          @if (store.state(); as state) {
            <p>Los vendedores se cargan desde <code>assets/data/sellers.json</code> y se transforman en objetos TypeScript.</p>
            <div class="row g-3">
              <div class="col-lg-5"><pre class="bg-dark text-light p-3 rounded small"><code>{{ state.sellers[0] | json }}</code></pre></div>
              <div class="col-lg-7"><ul class="list-group">@for (seller of state.sellers.slice(0,3); track seller.id) { <li class="list-group-item">{{ seller.displayName }} · {{ seller.type }}</li> }</ul></div>
            </div>
          }
        </div>
      }
      @case ('persistence') {
        <div class="demo-panel">
          <h3>Demo: persistencia local</h3>
          <label class="form-label" for="persistent-text">Texto guardado en LocalStorage</label>
          <input id="persistent-text" class="form-control" [value]="persistentText()" (input)="persistentText.set(asInput($event).value)">
          <p class="small mt-2">Recarga el navegador: este texto se conservará porque la demo lo serializa en LocalStorage.</p>
          <button type="button" class="btn btn-sm btn-outline-secondary" (click)="clearPersistentDemo()">Borrar dato de la demo</button>
        </div>
      }
      @case ('responsive') {
        <div class="demo-panel">
          <h3>Demo: diseño responsive y accesible</h3>
          <p>Reduce el ancho de la ventana: la cuadrícula pasa de cuatro columnas a dos y después a una. Los elementos conservan orden de lectura, etiqueta y foco visible.</p>
          <div class="responsive-demo-grid" aria-label="Ejemplo de cuadrícula responsive">
            @for (label of ['Panel', 'Vendedores', 'Series', 'Tutorial']; track label) {
              <div class="card-soft text-center"><i class="bi bi-layout-text-window" aria-hidden="true"></i><strong class="d-block">{{ label }}</strong></div>
            }
          </div>
          <label class="form-label mt-3" for="responsive-demo-input">Control con etiqueta accesible</label>
          <input id="responsive-demo-input" class="form-control" value="Navega hasta aquí con la tecla Tab" readonly>
        </div>
      }
      @default {
        <div class="demo-panel"><p class="mb-0">Esta lección no requiere una demostración interactiva adicional.</p></div>
      }
    }
  `
})
export class TutorialDemosComponent {
  readonly demo = input.required<string>();
  readonly store = inject(LotteryStoreService);
  private readonly fb = inject(FormBuilder);

  readonly campaignName = signal('Lotería de Navidad 2026');
  readonly demoNumber = signal('85812');
  readonly eventTicketSold = signal(false);
  readonly flowType = signal('all');
  readonly childEvents = signal(0);
  readonly communicationTicket = signal<LotteryTicket>({
    id: 'demo-ticket', campaignId: 'demo', seriesId: 'demo-series', fractionNumber: 1, status: 'available', assignedSellerId: 'demo-seller'
  });
  readonly signalTickets = signal<boolean[]>([true, true, true, false, false, false, false, false, false, false]);
  readonly createdDemoSellers = signal<string[]>([]);
  readonly persistentText = signal(localStorage.getItem('san-juan-demo-persistence') ?? 'Décimo reservado para la demo');

  readonly demoSellers = [
    { name: 'María del Olmo Ficticia', type: 'member' as SellerType },
    { name: 'Bar Plaza Ejemplo', type: 'establishment' as SellerType },
    { name: 'Peña Cultural Simulada', type: 'collaborator' as SellerType }
  ];

  readonly filteredDemoSellers = computed(() => this.demoSellers.filter((seller) => this.flowType() === 'all' || seller.type === this.flowType()));
  readonly signalSold = computed(() => this.signalTickets().filter(Boolean).length);
  readonly signalAvailable = computed(() => this.signalTickets().length - this.signalSold());
  readonly signalPercentage = computed(() => this.signalSold() * 10);
  readonly signalAmount = computed(() => this.signalSold() * 23);
  readonly signalSurcharge = computed(() => this.signalSold() * 3);

  readonly sellerForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    type: this.fb.nonNullable.control<SellerType>('member')
  });

  constructor() {
    effect(() => localStorage.setItem('san-juan-demo-persistence', this.persistentText()));
  }

  handleCommunication(): void {
    this.childEvents.update((count) => count + 1);
    this.communicationTicket.update((ticket) => ({ ...ticket, status: ticket.status === 'sold' ? 'available' : 'sold' }));
  }

  toggleSignalTicket(index: number): void {
    this.signalTickets.update((tickets) => tickets.map((sold, i) => i === index ? !sold : sold));
  }

  resetSignalDemo(): void {
    this.signalTickets.set([true, true, true, false, false, false, false, false, false, false]);
  }

  submitDemoSeller(): void {
    if (this.sellerForm.invalid) return;
    const value = this.sellerForm.getRawValue();
    this.createdDemoSellers.update((items) => [...items, `${value.name} (${value.type})`]);
    this.sellerForm.reset({ name: '', type: 'member' });
  }

  clearPersistentDemo(): void {
    this.persistentText.set('');
    localStorage.removeItem('san-juan-demo-persistence');
  }

  asInput(event: Event): HTMLInputElement | HTMLSelectElement {
    return event.target as HTMLInputElement | HTMLSelectElement;
  }
}
