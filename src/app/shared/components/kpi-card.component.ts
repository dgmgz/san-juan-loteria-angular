import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-kpi-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article class="section-card kpi-card h-100">
      <div class="d-flex justify-content-between align-items-start gap-2">
        <div>
          <p class="text-muted-sj small mb-1">{{ label() }}</p>
          <strong class="fs-3 text-success-emphasis">{{ value() }}</strong>
        </div>
        <i class="bi {{ icon() }} fs-3 text-secondary" aria-hidden="true"></i>
      </div>
      @if (help()) { <p class="small text-muted-sj mt-2 mb-1">{{ help() }}</p> }
      @if (lessonLink()) {
        <a class="small" [routerLink]="lessonLink()">¿Cómo funciona en Angular?</a>
      }
    </article>
  `
})
export class KpiCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly icon = input('bi-graph-up');
  readonly help = input('');
  readonly lessonLink = input<string[] | null>(null);
}
