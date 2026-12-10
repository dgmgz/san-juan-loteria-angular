import { describe, expect, it } from 'vitest';
import { Campaign, Seller } from '../src/app/core/models/lottery.models';
import {
  assignTickets,
  calculateCampaignMetrics,
  calculateSellerMetrics,
  createInitialState,
  reassignTicket,
  resetState,
  returnTicket,
  reverseSale,
  seedDemonstrationState,
  sellTicket,
  updateCampaign,
  updateSeller,
  validateStateConsistency
} from '../src/app/core/services/lottery-engine';

const campaign: Campaign = {
  id: 'campaign-test',
  name: 'Lotería de prueba',
  lotteryNumber: '85812',
  administration: 'Administración ficticia',
  startDate: '2026-09-21',
  endDate: '2026-12-19',
  faceValue: 20,
  salePrice: 23,
  surcharge: 3,
  totalSeries: 60,
  status: 'active'
};

const sellers: Seller[] = [
  { id: 'seller-001', displayName: 'Vendedora Uno', type: 'member', active: true },
  { id: 'seller-002', displayName: 'Vendedor Dos', type: 'establishment', active: true },
  { id: 'seller-003', displayName: 'Vendedor Inactivo', type: 'collaborator', active: false }
];

function emptyState() {
  return createInitialState(campaign, sellers);
}

function stateWithAssignedTicket() {
  const state = emptyState();
  const result = assignTickets(state, 'seller-001', [state.tickets[0].id], '2026-09-21T09:00:00.000Z');
  if (!result.ok || !result.state) throw new Error('No se pudo preparar la asignación');
  return result.state;
}

describe('generación de campaña', () => {
  it('genera 60 series de exactamente 10 décimos', () => {
    const state = emptyState();
    expect(state.series).toHaveLength(60);
    expect(state.tickets).toHaveLength(600);
    for (const series of state.series) {
      expect(state.tickets.filter((ticket) => ticket.seriesId === series.id)).toHaveLength(10);
    }
  });

  it('genera identificadores únicos y un estado consistente', () => {
    const state = emptyState();
    expect(new Set(state.series.map((item) => item.id)).size).toBe(60);
    expect(new Set(state.tickets.map((item) => item.id)).size).toBe(600);
    expect(validateStateConsistency(state)).toEqual([]);
  });

  it('genera una demostración útil incluso con un único vendedor activo', () => {
    const oneSeller = sellers.map((seller, index) => ({ ...seller, active: index === 0 }));
    const state = seedDemonstrationState(campaign, oneSeller);
    expect(state.tickets.some((ticket) => ticket.status === 'sold')).toBe(true);
    expect(validateStateConsistency(state)).toEqual([]);
  });
});

describe('asignación de décimos', () => {
  it('asigna correctamente un décimo disponible', () => {
    const state = stateWithAssignedTicket();
    expect(state.tickets[0].status).toBe('available');
    expect(state.tickets[0].assignedSellerId).toBe('seller-001');
    expect(state.assignments).toHaveLength(1);
  });

  it('bloquea la doble asignación de un décimo ya disponible', () => {
    const state = stateWithAssignedTicket();
    const result = assignTickets(state, 'seller-002', [state.tickets[0].id]);
    expect(result.ok).toBe(false);
    expect(result.message).toContain('Solo pueden asignarse');
  });

  it('bloquea asignaciones a vendedores inactivos', () => {
    const state = emptyState();
    const result = assignTickets(state, 'seller-003', [state.tickets[0].id]);
    expect(result.ok).toBe(false);
  });

  it('rechaza selecciones duplicadas', () => {
    const state = emptyState();
    const result = assignTickets(state, 'seller-001', [state.tickets[0].id, state.tickets[0].id]);
    expect(result.ok).toBe(false);
  });
});

describe('ventas, reversión, devolución y reasignación', () => {
  it('bloquea la venta de un décimo no asignado', () => {
    const state = emptyState();
    const result = sellTicket(state, state.tickets[0].id);
    expect(result.ok).toBe(false);
  });

  it('registra una venta y actualiza indicadores e importes', () => {
    const assigned = stateWithAssignedTicket();
    const result = sellTicket(assigned, assigned.tickets[0].id, '2026-09-22T10:00:00.000Z');
    expect(result.ok).toBe(true);
    const state = result.state!;
    expect(state.tickets[0].status).toBe('sold');
    const metrics = calculateCampaignMetrics(state);
    expect(metrics.soldTickets).toBe(1);
    expect(metrics.soldAmount).toBe(23);
    expect(metrics.faceValueSold).toBe(20);
    expect(metrics.generatedSurcharge).toBe(3);
    expect(metrics.salePercentage).toBe(0.2);
  });

  it('revierte una venta y restaura el estado disponible', () => {
    const assigned = stateWithAssignedTicket();
    const sold = sellTicket(assigned, assigned.tickets[0].id).state!;
    const result = reverseSale(sold, assigned.tickets[0].id);
    expect(result.ok).toBe(true);
    expect(result.state!.tickets[0].status).toBe('available');
    expect(calculateCampaignMetrics(result.state!).soldTickets).toBe(0);
  });

  it('bloquea la reversión de una venta inexistente', () => {
    const state = stateWithAssignedTicket();
    expect(reverseSale(state, state.tickets[0].id).ok).toBe(false);
  });

  it('devuelve un décimo no vendido conservando trazabilidad', () => {
    const state = stateWithAssignedTicket();
    const result = returnTicket(state, state.tickets[0].id);
    expect(result.ok).toBe(true);
    const ticket = result.state!.tickets[0];
    expect(ticket.status).toBe('returned');
    expect(ticket.assignedSellerId).toBeUndefined();
    expect(ticket.returnedFromSellerId).toBe('seller-001');
    expect(result.state!.operations.some((operation) => operation.type === 'return')).toBe(true);
  });

  it('permite reasignar un décimo devuelto', () => {
    const assigned = stateWithAssignedTicket();
    const returned = returnTicket(assigned, assigned.tickets[0].id).state!;
    const result = reassignTicket(returned, returned.tickets[0].id, 'seller-002');
    expect(result.ok).toBe(true);
    expect(result.state!.tickets[0].status).toBe('available');
    expect(result.state!.tickets[0].assignedSellerId).toBe('seller-002');
  });

  it('bloquea la reasignación de un décimo vendido', () => {
    const assigned = stateWithAssignedTicket();
    const sold = sellTicket(assigned, assigned.tickets[0].id).state!;
    const result = reassignTicket(sold, sold.tickets[0].id, 'seller-002');
    expect(result.ok).toBe(false);
  });
});

describe('métricas y reglas auxiliares', () => {
  it('evita divisiones entre cero en métricas por vendedor', () => {
    const state = emptyState();
    const metrics = calculateSellerMetrics(state, 'seller-001');
    expect(metrics.salePercentage).toBe(0);
    expect(metrics.assignedTickets).toBe(0);
  });

  it('calcula métricas por vendedor sin valores hardcodeados', () => {
    const assigned = stateWithAssignedTicket();
    const sold = sellTicket(assigned, assigned.tickets[0].id).state!;
    const metrics = calculateSellerMetrics(sold, 'seller-001');
    expect(metrics.assignedTickets).toBe(1);
    expect(metrics.soldTickets).toBe(1);
    expect(metrics.salePercentage).toBe(100);
    expect(metrics.soldAmount).toBe(23);
  });

  it('valida importes de campaña coherentes', () => {
    const state = emptyState();
    const result = updateCampaign(state, { faceValue: 20, surcharge: 3, salePrice: 24 });
    expect(result.ok).toBe(false);
  });

  it('impide desactivar vendedores con décimos asignados', () => {
    const state = stateWithAssignedTicket();
    const result = updateSeller(state, 'seller-001', { active: false });
    expect(result.ok).toBe(false);
  });

  it('conserva la consistencia tras serializar y deserializar como JSON', () => {
    const state = seedDemonstrationState(campaign, sellers);
    const restored = JSON.parse(JSON.stringify(state));
    expect(validateStateConsistency(restored)).toEqual([]);
    expect(restored.tickets).toHaveLength(600);
  });

  it('restaura datos iniciales de demostración mediante reset', () => {
    const seeded = seedDemonstrationState(campaign, sellers);
    expect(seeded.tickets.some((ticket) => ticket.status === 'sold')).toBe(true);
    const prepared = seedStateWithoutSales();
    const modified = sellTicket(prepared, prepared.tickets[0].id);
    expect(modified.ok).toBe(true);
    const reset = resetState(campaign, sellers);
    expect(validateStateConsistency(reset)).toEqual([]);
    expect(reset.operations.some((operation) => operation.type === 'reset')).toBe(true);
    expect(reset.tickets).toHaveLength(600);
  });
});

function seedStateWithoutSales() {
  const state = emptyState();
  const assigned = assignTickets(state, 'seller-001', [state.tickets[0].id]);
  return assigned.state!;
}
