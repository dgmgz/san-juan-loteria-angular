import { Component, input, output } from '@angular/core';
import { LotteryTicket } from '../../core/models/lottery.models';
import { StatusBadgeComponent } from './status-badge.component';

export type TicketAction = 'sell' | 'reverse' | 'return';

@Component({
  selector: 'app-ticket-card',
  standalone: true,
  imports: [StatusBadgeComponent],
  template: `
    <article class="ticket-card" [class.sold]="ticket().status === 'sold'" [class.available]="ticket().status === 'available'" [class.returned]="ticket().status === 'returned'" [class.unassigned]="ticket().status === 'unassigned'">
      <div class="d-flex justify-content-between align-items-start gap-2">
        <div>
          <strong>Fracción {{ ticket().fractionNumber }}</strong>
          <div class="small text-muted-sj">{{ seriesLabel() }}</div>
        </div>
        <app-status-badge [status]="ticket().status" />
      </div>
      @if (sellerName()) { <div class="small mt-1">{{ sellerName() }}</div> }
      <div class="d-grid gap-1 mt-2">
        @if (ticket().status === 'available' && actions()) {
          <button type="button" class="btn btn-sm btn-sj-primary" (click)="action.emit('sell')">Vender</button>
          <button type="button" class="btn btn-sm btn-outline-danger" (click)="action.emit('return')">Devolver</button>
        }
        @if (ticket().status === 'sold' && actions()) {
          <button type="button" class="btn btn-sm btn-outline-secondary" (click)="action.emit('reverse')">Revertir venta</button>
        }
      </div>
    </article>
  `
})
export class TicketCardComponent {
  readonly ticket = input.required<LotteryTicket>();
  readonly seriesLabel = input.required<string>();
  readonly sellerName = input('');
  readonly actions = input(true);
  readonly action = output<TicketAction>();
}
