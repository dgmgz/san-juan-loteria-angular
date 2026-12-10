import { HttpClient } from '@angular/common/http';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { Campaign, LotteryState, OperationResult, Seller } from '../models/lottery.models';
import {
  addSeller,
  assignTickets,
  calculateCampaignMetrics,
  calculateSellerMetrics,
  reassignTicket,
  resetState,
  returnTicket,
  reverseSale,
  seedDemonstrationState,
  sellTicket,
  updateCampaign,
  updateSeller,
  validateStateConsistency
} from './lottery-engine';

const STORAGE_KEY = 'san-juan-lottery-state-v1';

@Injectable({ providedIn: 'root' })
export class LotteryStoreService {
  private readonly http = inject(HttpClient);
  private readonly stateSignal = signal<LotteryState | null>(null);

  readonly state = this.stateSignal.asReadonly();
  readonly loading = signal(true);
  readonly loadError = signal<string | null>(null);
  readonly feedback = signal<{ type: 'success' | 'danger'; message: string } | null>(null);
  readonly metrics = computed(() => {
    const state = this.stateSignal();
    return state ? calculateCampaignMetrics(state) : null;
  });

  constructor() {
    effect(() => {
      const state = this.stateSignal();
      if (state) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    });
    this.loadInitialData();
  }

  sellerMetrics(sellerId: string) {
    const state = this.stateSignal();
    return state ? calculateSellerMetrics(state, sellerId) : null;
  }

  sellerById(sellerId?: string): Seller | undefined {
    return this.stateSignal()?.sellers.find((seller) => seller.id === sellerId);
  }

  assignTickets(sellerId: string, ticketIds: string[]): OperationResult {
    return this.apply((state) => assignTickets(state, sellerId, ticketIds));
  }

  sellTicket(ticketId: string): OperationResult {
    return this.apply((state) => sellTicket(state, ticketId));
  }

  reverseSale(ticketId: string): OperationResult {
    return this.apply((state) => reverseSale(state, ticketId));
  }

  returnTicket(ticketId: string): OperationResult {
    return this.apply((state) => returnTicket(state, ticketId));
  }

  reassignTicket(ticketId: string, sellerId: string): OperationResult {
    return this.apply((state) => reassignTicket(state, ticketId, sellerId));
  }

  addSeller(seller: Omit<Seller, 'id'>): OperationResult {
    return this.apply((state) => addSeller(state, seller));
  }

  updateSeller(sellerId: string, changes: Partial<Omit<Seller, 'id'>>): OperationResult {
    return this.apply((state) => updateSeller(state, sellerId, changes));
  }

  updateCampaign(changes: Partial<Campaign>): OperationResult {
    return this.apply((state) => updateCampaign(state, changes));
  }

  resetDemonstration(): void {
    forkJoin({
      campaign: this.http.get<Campaign>('assets/data/campaign.json'),
      sellers: this.http.get<Seller[]>('assets/data/sellers.json')
    }).subscribe({
      next: ({ campaign, sellers }) => {
        this.stateSignal.set(resetState(campaign, sellers));
        this.feedback.set({ type: 'success', message: 'Los datos de demostración se han restaurado.' });
      },
      error: () => {
        const current = this.stateSignal();
        if (!current) return;
        this.stateSignal.set(resetState(current.campaign, current.sellers));
        this.feedback.set({ type: 'success', message: 'Los datos se han restaurado usando la versión local disponible.' });
      }
    });
  }

  clearFeedback(): void {
    this.feedback.set(null);
  }

  private apply(operation: (state: LotteryState) => OperationResult): OperationResult {
    const state = this.stateSignal();
    if (!state) {
      return { ok: false, message: 'La aplicación todavía está cargando los datos.' };
    }
    const result = operation(state);
    if (result.ok && result.state) {
      const consistencyErrors = validateStateConsistency(result.state);
      if (consistencyErrors.length > 0) {
        const message = `Operación bloqueada por inconsistencia: ${consistencyErrors[0]}`;
        this.feedback.set({ type: 'danger', message });
        return { ok: false, message };
      }
      this.stateSignal.set(result.state);
    }
    this.feedback.set({ type: result.ok ? 'success' : 'danger', message: result.message });
    return result;
  }

  private loadInitialData(): void {
    const persisted = this.readPersistedState();
    if (persisted) {
      this.stateSignal.set(persisted);
      this.loading.set(false);
      return;
    }

    forkJoin({
      campaign: this.http.get<Campaign>('assets/data/campaign.json'),
      sellers: this.http.get<Seller[]>('assets/data/sellers.json')
    }).subscribe({
      next: ({ campaign, sellers }) => {
        this.stateSignal.set(seedDemonstrationState(campaign, sellers));
        this.loading.set(false);
      },
      error: () => {
        this.loadError.set('No se han podido cargar los datos JSON locales de demostración.');
        this.loading.set(false);
      }
    });
  }

  private readPersistedState(): LotteryState | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as LotteryState;
      return validateStateConsistency(parsed).length === 0 ? parsed : null;
    } catch {
      return null;
    }
  }
}
