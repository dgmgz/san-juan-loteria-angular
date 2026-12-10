export type CampaignStatus = 'draft' | 'active' | 'closed';
export type SellerType = 'member' | 'establishment' | 'collaborator';
export type TicketStatus = 'unassigned' | 'available' | 'sold' | 'returned';
export type AssignmentStatus = 'active' | 'closed';
export type OperationType = 'assignment' | 'sale' | 'sale_reversal' | 'return' | 'reassignment' | 'reset';

export interface Campaign {
  id: string;
  name: string;
  lotteryNumber: string;
  administration: string;
  startDate: string;
  endDate: string;
  faceValue: number;
  salePrice: number;
  surcharge: number;
  totalSeries: number;
  status: CampaignStatus;
}

export interface Seller {
  id: string;
  displayName: string;
  type: SellerType;
  active: boolean;
  notes?: string;
}

export interface LotterySeries {
  id: string;
  campaignId: string;
  seriesNumber: number;
}

export interface LotteryTicket {
  id: string;
  campaignId: string;
  seriesId: string;
  fractionNumber: number;
  status: TicketStatus;
  assignedSellerId?: string;
  assignedAt?: string;
  soldAt?: string;
  returnedAt?: string;
  returnedFromSellerId?: string;
}

export interface Assignment {
  id: string;
  sellerId: string;
  campaignId: string;
  ticketIds: string[];
  assignedAt: string;
  status: AssignmentStatus;
}

export interface Operation {
  id: string;
  campaignId: string;
  type: OperationType;
  ticketId?: string;
  sellerId?: string;
  timestamp: string;
  description: string;
}

export interface LotteryState {
  campaign: Campaign;
  sellers: Seller[];
  series: LotterySeries[];
  tickets: LotteryTicket[];
  assignments: Assignment[];
  operations: Operation[];
}

export interface CampaignMetrics {
  totalTickets: number;
  assignedTickets: number;
  unassignedTickets: number;
  soldTickets: number;
  availableTickets: number;
  returnedTickets: number;
  salePercentage: number;
  soldAmount: number;
  faceValueSold: number;
  generatedSurcharge: number;
  activeSellers: number;
}

export interface SellerMetrics {
  sellerId: string;
  assignedTickets: number;
  soldTickets: number;
  availableTickets: number;
  returnedTickets: number;
  salePercentage: number;
  soldAmount: number;
  generatedSurcharge: number;
}

export interface OperationResult {
  ok: boolean;
  message: string;
  state?: LotteryState;
}

export const SELLER_TYPE_LABELS: Record<SellerType, string> = {
  member: 'Cofrade',
  establishment: 'Establecimiento',
  collaborator: 'Colaborador'
};

export const TICKET_STATUS_LABELS: Record<TicketStatus, string> = {
  unassigned: 'Sin asignar',
  available: 'Disponible',
  sold: 'Vendido',
  returned: 'Devuelto'
};
