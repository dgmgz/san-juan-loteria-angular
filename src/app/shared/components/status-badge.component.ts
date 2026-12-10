import { Component, computed, input } from '@angular/core';
import { TICKET_STATUS_LABELS, TicketStatus } from '../../core/models/lottery.models';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `<span class="badge" [class]="badgeClass()">{{ label() }}</span>`
})
export class StatusBadgeComponent {
  readonly status = input.required<TicketStatus>();
  readonly label = computed(() => TICKET_STATUS_LABELS[this.status()]);
  readonly badgeClass = computed(() => ({
    unassigned: 'text-bg-secondary',
    available: 'text-bg-light border',
    sold: 'text-bg-success',
    returned: 'text-bg-danger'
  }[this.status()]));
}
