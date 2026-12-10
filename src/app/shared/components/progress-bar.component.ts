import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  template: `
    <div class="progress" role="progressbar" [attr.aria-label]="label()" [attr.aria-valuenow]="value()" aria-valuemin="0" aria-valuemax="100">
      <div class="progress-bar" [style.width.%]="value()"></div>
    </div>
    <small class="text-muted-sj">{{ label() }}: {{ value() | number:'1.0-1' }}%</small>
  `,
  imports: [DecimalPipe]
})
export class ProgressBarComponent {
  readonly value = input.required<number>();
  readonly label = input('Progreso');
}
