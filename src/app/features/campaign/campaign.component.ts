import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, effect, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LotteryStoreService } from '../../core/services/lottery-store.service';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CurrencyPipe, DatePipe],
  template: `
    <div class="page-shell">
      <div class="d-flex justify-content-between align-items-end flex-wrap gap-2 mb-4">
        <div>
          <p class="text-muted-sj mb-1">Área de gestión</p>
          <h1>Gestión de campaña</h1>
        </div>
        <a routerLink="/tutorial/formularios-validacion" class="btn btn-sj-outline">¿Cómo funciona en Angular?</a>
      </div>

      @if (store.state(); as state) {
        <div class="row g-4">
          <div class="col-lg-5">
            <section class="section-card">
              <h2>Datos de la campaña</h2>
              <dl class="row">
                <dt class="col-sm-5">Nombre</dt><dd class="col-sm-7">{{ state.campaign.name }}</dd>
                <dt class="col-sm-5">Número</dt><dd class="col-sm-7"><strong>{{ state.campaign.lotteryNumber }}</strong></dd>
                <dt class="col-sm-5">Administración</dt><dd class="col-sm-7">{{ state.campaign.administration }}</dd>
                <dt class="col-sm-5">Periodo</dt><dd class="col-sm-7">{{ state.campaign.startDate | date:'dd/MM/yyyy' }} – {{ state.campaign.endDate | date:'dd/MM/yyyy' }}</dd>
                <dt class="col-sm-5">Series</dt><dd class="col-sm-7">{{ state.campaign.totalSeries }} series × 10 décimos</dd>
                <dt class="col-sm-5">Estado</dt><dd class="col-sm-7"><span class="badge text-bg-success">{{ state.campaign.status }}</span></dd>
              </dl>
              <div class="card-soft small">
                El volumen de series permanece bloqueado para mantener consistentes los identificadores ya generados.
              </div>
            </section>
          </div>
          <div class="col-lg-7">
            <section class="section-card">
              <h2>Editar parámetros permitidos</h2>
              <form [formGroup]="form" (ngSubmit)="save()" class="row g-3">
                <div class="col-md-6">
                  <label class="form-label" for="name">Nombre</label>
                  <input id="name" class="form-control" formControlName="name">
                  @if (form.controls.name.invalid && form.controls.name.touched) { <div class="form-text text-danger">El nombre es obligatorio.</div> }
                </div>
                <div class="col-md-6">
                  <label class="form-label" for="lotteryNumber">Número de lotería</label>
                  <input id="lotteryNumber" class="form-control" formControlName="lotteryNumber" inputmode="numeric">
                  @if (form.controls.lotteryNumber.invalid && form.controls.lotteryNumber.touched) { <div class="form-text text-danger">Debe contener exactamente 5 dígitos.</div> }
                </div>
                <div class="col-md-6">
                  <label class="form-label" for="startDate">Inicio</label>
                  <input id="startDate" type="date" class="form-control" formControlName="startDate">
                </div>
                <div class="col-md-6">
                  <label class="form-label" for="endDate">Fin</label>
                  <input id="endDate" type="date" class="form-control" formControlName="endDate">
                </div>
                <div class="col-md-4">
                  <label class="form-label" for="faceValue">Precio base</label>
                  <input id="faceValue" type="number" min="0.01" step="0.01" class="form-control" formControlName="faceValue">
                </div>
                <div class="col-md-4">
                  <label class="form-label" for="surcharge">Recargo</label>
                  <input id="surcharge" type="number" min="0" step="0.01" class="form-control" formControlName="surcharge">
                </div>
                <div class="col-md-4">
                  <label class="form-label" for="salePrice">Precio de venta</label>
                  <input id="salePrice" type="number" min="0.01" step="0.01" class="form-control" formControlName="salePrice">
                </div>
                <div class="col-12">
                  <button type="submit" class="btn btn-sj-primary" [disabled]="form.invalid">Guardar cambios</button>
                  <span class="small text-muted-sj ms-2">Se valida que venta = base + recargo.</span>
                </div>
              </form>
            </section>
            <section class="section-card mt-3">
              <h2>Importes actuales</h2>
              <div class="row text-center">
                <div class="col-md-4"><strong>{{ state.campaign.faceValue | currency:'EUR' }}</strong><div class="small text-muted-sj">base</div></div>
                <div class="col-md-4"><strong>{{ state.campaign.surcharge | currency:'EUR' }}</strong><div class="small text-muted-sj">recargo</div></div>
                <div class="col-md-4"><strong>{{ state.campaign.salePrice | currency:'EUR' }}</strong><div class="small text-muted-sj">venta simulada</div></div>
              </div>
            </section>
          </div>
        </div>
      }
    </div>
  `
})
export class CampaignComponent {
  readonly store = inject(LotteryStoreService);
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    lotteryNumber: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]],
    startDate: ['', Validators.required],
    endDate: ['', Validators.required],
    faceValue: [0, [Validators.required, Validators.min(0.01)]],
    surcharge: [0, [Validators.required, Validators.min(0)]],
    salePrice: [0, [Validators.required, Validators.min(0.01)]]
  });

  constructor() {
    effect(() => {
      const campaign = this.store.state()?.campaign;
      if (campaign) {
        this.form.patchValue({
          name: campaign.name,
          lotteryNumber: campaign.lotteryNumber,
          startDate: campaign.startDate,
          endDate: campaign.endDate,
          faceValue: campaign.faceValue,
          surcharge: campaign.surcharge,
          salePrice: campaign.salePrice
        }, { emitEvent: false });
      }
    });
  }

  save(): void {
    if (this.form.invalid) return;
    const raw = this.form.getRawValue();
    this.store.updateCampaign({
      name: raw.name.trim(),
      lotteryNumber: raw.lotteryNumber,
      startDate: raw.startDate,
      endDate: raw.endDate,
      faceValue: Number(raw.faceValue),
      surcharge: Number(raw.surcharge),
      salePrice: Number(raw.salePrice)
    });
  }
}
