import {
  Assignment,
  Campaign,
  CampaignMetrics,
  LotterySeries,
  LotteryState,
  LotteryTicket,
  Operation,
  OperationResult,
  Seller,
  SellerMetrics
} from '../models/lottery.models';

export function cloneState(state: LotteryState): LotteryState {
  return structuredClone(state);
}

export function createInitialState(campaign: Campaign, sellers: Seller[]): LotteryState {
  const series: LotterySeries[] = [];
  const tickets: LotteryTicket[] = [];

  for (let seriesNumber = 1; seriesNumber <= campaign.totalSeries; seriesNumber += 1) {
    const seriesId = `series-${String(seriesNumber).padStart(3, '0')}`;
    series.push({ id: seriesId, campaignId: campaign.id, seriesNumber });

    for (let fractionNumber = 1; fractionNumber <= 10; fractionNumber += 1) {
      tickets.push({
        id: `ticket-${seriesId}-f${fractionNumber}`,
        campaignId: campaign.id,
        seriesId,
        fractionNumber,
        status: 'unassigned'
      });
    }
  }

  assertUniqueIds(series.map((item) => item.id), 'series');
  assertUniqueIds(tickets.map((item) => item.id), 'tickets');

  return { campaign, sellers: structuredClone(sellers), series, tickets, assignments: [], operations: [] };
}

export function seedDemonstrationState(campaign: Campaign, sellers: Seller[]): LotteryState {
  let state = createInitialState(campaign, sellers);
  const seedTime = '2026-09-21T09:00:00.000Z';
  const activeSellers = sellers.filter((seller) => seller.active);
  if (activeSellers.length === 0 || state.series.length < 4) {
    return state;
  }

  const firstSeriesTickets = ticketsInSeries(state, state.series[0].id).map((ticket) => ticket.id);
  const secondSeriesTickets = ticketsInSeries(state, state.series[1].id).map((ticket) => ticket.id);
  const thirdSeriesTickets = ticketsInSeries(state, state.series[2].id).map((ticket) => ticket.id);
  const fourthSeriesTickets = ticketsInSeries(state, state.series[3].id).map((ticket) => ticket.id);

  state = must(assignTickets(state, activeSellers[0].id, firstSeriesTickets, seedTime));
  state = must(assignTickets(state, activeSellers[1 % activeSellers.length].id, secondSeriesTickets, seedTime));
  state = must(assignTickets(state, activeSellers[2 % activeSellers.length].id, thirdSeriesTickets, seedTime));
  state = must(assignTickets(state, activeSellers[0].id, fourthSeriesTickets.slice(0, 5), seedTime));

  firstSeriesTickets.slice(0, 7).forEach((ticketId, index) => {
    state = must(sellTicket(state, ticketId, `2026-09-${String(22 + index).padStart(2, '0')}T10:00:00.000Z`));
  });
  secondSeriesTickets.slice(0, 4).forEach((ticketId, index) => {
    state = must(sellTicket(state, ticketId, `2026-09-${String(24 + index).padStart(2, '0')}T11:00:00.000Z`));
  });
  state = must(returnTicket(state, thirdSeriesTickets[8], '2026-09-29T12:00:00.000Z'));

  return state;
}

function must(result: OperationResult): LotteryState {
  if (!result.ok || !result.state) {
    throw new Error(result.message);
  }
  return result.state;
}

export function assignTickets(state: LotteryState, sellerId: string, ticketIds: string[], timestamp = new Date().toISOString()): OperationResult {
  const seller = state.sellers.find((item) => item.id === sellerId);
  if (!seller || !seller.active) {
    return failure('El vendedor seleccionado no existe o está inactivo.');
  }
  if (ticketIds.length === 0 || new Set(ticketIds).size !== ticketIds.length) {
    return failure('La selección de décimos está vacía o contiene duplicados.');
  }

  const next = cloneState(state);
  const selected = ticketIds.map((id) => next.tickets.find((ticket) => ticket.id === id));
  if (selected.some((ticket) => !ticket)) {
    return failure('Alguno de los décimos seleccionados no existe.');
  }
  const invalid = selected.find((ticket) => ticket && !['unassigned', 'returned'].includes(ticket.status));
  if (invalid) {
    return failure('Solo pueden asignarse décimos sin asignar o devueltos. Las ventas deben revertirse antes.');
  }

  const assignment: Assignment = {
    id: nextId('assignment', next.assignments.map((item) => item.id)),
    sellerId,
    campaignId: state.campaign.id,
    ticketIds: [...ticketIds],
    assignedAt: timestamp,
    status: 'active'
  };
  next.assignments.push(assignment);

  selected.forEach((ticket) => {
    if (!ticket) return;
    ticket.status = 'available';
    ticket.assignedSellerId = sellerId;
    ticket.assignedAt = timestamp;
    delete ticket.soldAt;
    delete ticket.returnedAt;
    delete ticket.returnedFromSellerId;
  });

  addOperation(next, 'assignment', `Asignados ${ticketIds.length} décimos a ${seller.displayName}.`, timestamp, undefined, sellerId);
  return success(`Se han asignado ${ticketIds.length} décimos a ${seller.displayName}.`, next);
}

export function sellTicket(state: LotteryState, ticketId: string, timestamp = new Date().toISOString()): OperationResult {
  const next = cloneState(state);
  const ticket = next.tickets.find((item) => item.id === ticketId);
  if (!ticket) return failure('El décimo seleccionado no existe.');
  if (ticket.status !== 'available' || !ticket.assignedSellerId) {
    return failure('No puede registrarse la venta: el décimo debe estar asignado y disponible.');
  }

  ticket.status = 'sold';
  ticket.soldAt = timestamp;
  const seller = next.sellers.find((item) => item.id === ticket.assignedSellerId);
  addOperation(next, 'sale', `Venta simulada del décimo ${describeTicket(next, ticket)}${seller ? ` por ${seller.displayName}` : ''}.`, timestamp, ticketId, ticket.assignedSellerId);
  return success('Venta simulada registrada correctamente.', next);
}

export function reverseSale(state: LotteryState, ticketId: string, timestamp = new Date().toISOString()): OperationResult {
  const next = cloneState(state);
  const ticket = next.tickets.find((item) => item.id === ticketId);
  if (!ticket) return failure('El décimo seleccionado no existe.');
  if (ticket.status !== 'sold') {
    return failure('Solo puede revertirse una venta registrada previamente.');
  }

  ticket.status = 'available';
  delete ticket.soldAt;
  addOperation(next, 'sale_reversal', `Revertida la venta simulada del décimo ${describeTicket(next, ticket)}.`, timestamp, ticketId, ticket.assignedSellerId);
  return success('La venta simulada se ha revertido correctamente.', next);
}

export function returnTicket(state: LotteryState, ticketId: string, timestamp = new Date().toISOString()): OperationResult {
  const next = cloneState(state);
  const ticket = next.tickets.find((item) => item.id === ticketId);
  if (!ticket) return failure('El décimo seleccionado no existe.');
  if (ticket.status !== 'available' || !ticket.assignedSellerId) {
    return failure('Solo pueden devolverse décimos asignados que no estén vendidos.');
  }

  const previousSellerId = ticket.assignedSellerId;
  ticket.status = 'returned';
  ticket.returnedAt = timestamp;
  ticket.returnedFromSellerId = previousSellerId;
  delete ticket.assignedSellerId;
  delete ticket.assignedAt;
  addOperation(next, 'return', `Devuelto el décimo ${describeTicket(next, ticket)}.`, timestamp, ticketId, previousSellerId);
  return success('Décimo devuelto con trazabilidad registrada.', next);
}

export function reassignTicket(state: LotteryState, ticketId: string, sellerId: string, timestamp = new Date().toISOString()): OperationResult {
  const seller = state.sellers.find((item) => item.id === sellerId);
  if (!seller || !seller.active) return failure('El vendedor de destino no existe o está inactivo.');
  const next = cloneState(state);
  const ticket = next.tickets.find((item) => item.id === ticketId);
  if (!ticket) return failure('El décimo seleccionado no existe.');
  if (!['available', 'returned'].includes(ticket.status)) {
    return failure('Solo pueden reasignarse décimos disponibles o devueltos.');
  }
  if (ticket.assignedSellerId === sellerId) {
    return failure('El décimo ya está asignado al vendedor seleccionado.');
  }

  const originSellerId = ticket.assignedSellerId;
  ticket.status = 'available';
  ticket.assignedSellerId = sellerId;
  ticket.assignedAt = timestamp;
  delete ticket.returnedAt;
  delete ticket.returnedFromSellerId;
  addOperation(next, 'reassignment', `Reasignado el décimo ${describeTicket(next, ticket)} a ${seller.displayName}.`, timestamp, ticketId, sellerId);
  const assignment: Assignment = {
    id: nextId('assignment', next.assignments.map((item) => item.id)),
    sellerId,
    campaignId: state.campaign.id,
    ticketIds: [ticketId],
    assignedAt: timestamp,
    status: 'active'
  };
  next.assignments.push(assignment);
  void originSellerId;
  return success(`Décimo reasignado a ${seller.displayName}.`, next);
}

export function addSeller(state: LotteryState, seller: Omit<Seller, 'id'>): OperationResult {
  if (!seller.displayName.trim()) return failure('El nombre visible del vendedor es obligatorio.');
  const next = cloneState(state);
  const newSeller: Seller = { ...seller, displayName: seller.displayName.trim(), id: nextId('seller', next.sellers.map((item) => item.id)) };
  next.sellers.push(newSeller);
  return success(`Vendedor ${newSeller.displayName} creado correctamente.`, next);
}

export function updateSeller(state: LotteryState, sellerId: string, changes: Partial<Omit<Seller, 'id'>>): OperationResult {
  const next = cloneState(state);
  const seller = next.sellers.find((item) => item.id === sellerId);
  if (!seller) return failure('El vendedor seleccionado no existe.');
  if (changes.displayName !== undefined && !changes.displayName.trim()) return failure('El nombre visible no puede quedar vacío.');

  const willDeactivate = changes.active === false;
  if (willDeactivate && next.tickets.some((ticket) => ticket.assignedSellerId === sellerId && ['available', 'sold'].includes(ticket.status))) {
    return failure('No puede desactivarse un vendedor con décimos actualmente asignados.');
  }

  Object.assign(seller, changes, { displayName: (changes.displayName ?? seller.displayName).trim() });
  return success('Vendedor actualizado correctamente.', next);
}

export function updateCampaign(state: LotteryState, changes: Partial<Campaign>): OperationResult {
  const next = cloneState(state);
  const salePrice = changes.salePrice ?? next.campaign.salePrice;
  const faceValue = changes.faceValue ?? next.campaign.faceValue;
  const surcharge = changes.surcharge ?? next.campaign.surcharge;
  if (salePrice <= 0 || faceValue <= 0 || surcharge < 0) return failure('Los importes deben ser positivos.');
  if (Math.abs(salePrice - faceValue - surcharge) > 0.0001) return failure('El precio de venta debe ser igual al precio base más el recargo.');
  if (changes.startDate && changes.endDate && changes.startDate > changes.endDate) return failure('La fecha de inicio no puede ser posterior a la fecha de fin.');
  if (changes.totalSeries !== undefined && changes.totalSeries !== next.campaign.totalSeries) {
    return failure('El volumen de series no puede modificarse una vez generada la campaña de demostración.');
  }

  next.campaign = { ...next.campaign, ...changes, totalSeries: next.campaign.totalSeries };
  return success('Campaña actualizada correctamente.', next);
}

export function calculateCampaignMetrics(state: LotteryState): CampaignMetrics {
  const totalTickets = state.tickets.length;
  const soldTickets = countByStatus(state, 'sold');
  const availableTickets = countByStatus(state, 'available');
  const returnedTickets = countByStatus(state, 'returned');
  const unassignedTickets = countByStatus(state, 'unassigned');
  const assignedTickets = soldTickets + availableTickets;

  return {
    totalTickets,
    assignedTickets,
    unassignedTickets,
    soldTickets,
    availableTickets,
    returnedTickets,
    salePercentage: percentage(soldTickets, totalTickets),
    soldAmount: roundMoney(soldTickets * state.campaign.salePrice),
    faceValueSold: roundMoney(soldTickets * state.campaign.faceValue),
    generatedSurcharge: roundMoney(soldTickets * state.campaign.surcharge),
    activeSellers: state.sellers.filter((seller) => seller.active).length
  };
}

export function calculateSellerMetrics(state: LotteryState, sellerId: string): SellerMetrics {
  const assignedTickets = state.tickets.filter((ticket) => ticket.assignedSellerId === sellerId && ['available', 'sold'].includes(ticket.status)).length;
  const soldTickets = state.tickets.filter((ticket) => ticket.assignedSellerId === sellerId && ticket.status === 'sold').length;
  const availableTickets = state.tickets.filter((ticket) => ticket.assignedSellerId === sellerId && ticket.status === 'available').length;
  const returnedTickets = state.operations.filter((operation) => operation.type === 'return' && operation.sellerId === sellerId).length;

  return {
    sellerId,
    assignedTickets,
    soldTickets,
    availableTickets,
    returnedTickets,
    salePercentage: percentage(soldTickets, assignedTickets),
    soldAmount: roundMoney(soldTickets * state.campaign.salePrice),
    generatedSurcharge: roundMoney(soldTickets * state.campaign.surcharge)
  };
}

export function campaignProgressPercentage(campaign: Campaign, at = new Date()): number {
  const start = Date.parse(campaign.startDate);
  const end = Date.parse(campaign.endDate);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return 0;
  return Math.min(100, Math.max(0, ((at.getTime() - start) / (end - start)) * 100));
}

export function ticketsInSeries(state: LotteryState, seriesId: string): LotteryTicket[] {
  return state.tickets.filter((ticket) => ticket.seriesId === seriesId).sort((a, b) => a.fractionNumber - b.fractionNumber);
}

export function seriesLabel(state: LotteryState, seriesId: string): string {
  const series = state.series.find((item) => item.id === seriesId);
  return series ? `Serie ${series.seriesNumber}` : 'Serie desconocida';
}

export function validateStateConsistency(state: LotteryState): string[] {
  const errors: string[] = [];
  ['campaign', 'seller', 'series', 'ticket', 'assignment', 'operation'].forEach(() => undefined);
  assertUniqueIdsSafe(state.series.map((item) => item.id), 'series', errors);
  assertUniqueIdsSafe(state.tickets.map((item) => item.id), 'décimos', errors);
  assertUniqueIdsSafe(state.sellers.map((item) => item.id), 'vendedores', errors);

  state.series.forEach((series) => {
    const count = state.tickets.filter((ticket) => ticket.seriesId === series.id).length;
    if (count !== 10) errors.push(`La serie ${series.seriesNumber} contiene ${count} décimos en lugar de 10.`);
  });

  state.tickets.forEach((ticket) => {
    if (!state.series.some((series) => series.id === ticket.seriesId)) errors.push(`El décimo ${ticket.id} pertenece a una serie inexistente.`);
    if (ticket.status === 'sold' && !ticket.assignedSellerId) errors.push(`El décimo ${ticket.id} está vendido sin vendedor asignado.`);
    if (ticket.status === 'available' && !ticket.assignedSellerId) errors.push(`El décimo ${ticket.id} está disponible sin asignación.`);
    if (ticket.status === 'unassigned' && ticket.assignedSellerId) errors.push(`El décimo ${ticket.id} está sin asignar pero conserva vendedor.`);
  });

  return errors;
}

export function resetState(campaign: Campaign, sellers: Seller[], timestamp = new Date().toISOString()): LotteryState {
  const state = seedDemonstrationState(campaign, sellers);
  addOperation(state, 'reset', 'Datos de demostración restaurados a su estado inicial.', timestamp);
  return state;
}

function addOperation(state: LotteryState, type: Operation['type'], description: string, timestamp: string, ticketId?: string, sellerId?: string): void {
  const operation: Operation = {
    id: nextId('operation', state.operations.map((item) => item.id)),
    campaignId: state.campaign.id,
    type,
    timestamp,
    description
  };
  if (ticketId) operation.ticketId = ticketId;
  if (sellerId) operation.sellerId = sellerId;
  state.operations.unshift(operation);
}

function nextId(prefix: string, existingIds: string[]): string {
  let index = existingIds.length + 1;
  let candidate = `${prefix}-${String(index).padStart(3, '0')}`;
  while (existingIds.includes(candidate)) {
    index += 1;
    candidate = `${prefix}-${String(index).padStart(3, '0')}`;
  }
  return candidate;
}

function countByStatus(state: LotteryState, status: LotteryTicket['status']): number {
  return state.tickets.filter((ticket) => ticket.status === status).length;
}

function percentage(part: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((part / total) * 1000) / 10;
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

function describeTicket(state: LotteryState, ticket: LotteryTicket): string {
  return `${seriesLabel(state, ticket.seriesId)}, fracción ${ticket.fractionNumber}`;
}

function success(message: string, state: LotteryState): OperationResult {
  return { ok: true, message, state };
}

function failure(message: string): OperationResult {
  return { ok: false, message };
}

function assertUniqueIds(ids: string[], label: string): void {
  if (new Set(ids).size !== ids.length) throw new Error(`Identificadores duplicados en ${label}.`);
}

function assertUniqueIdsSafe(ids: string[], label: string, errors: string[]): void {
  if (new Set(ids).size !== ids.length) errors.push(`Identificadores duplicados en ${label}.`);
}
