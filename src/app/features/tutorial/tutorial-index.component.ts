import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LessonLevel } from '../../core/models/tutorial.models';
import { TutorialService } from '../../core/services/tutorial.service';
import { ProgressBarComponent } from '../../shared/components/progress-bar.component';

@Component({
  standalone: true,
  imports: [RouterLink, ProgressBarComponent],
  template: `
    <div class="page-shell">
      <div class="row align-items-end g-3 mb-4">
        <div class="col-lg-8">
          <p class="text-muted-sj mb-1">Área educativa</p>
          <h1>Tutorial práctico de Angular</h1>
          <p class="mb-0">Aprende Angular analizando y modificando el sistema real de gestión de lotería incluido en esta misma aplicación.</p>
        </div>
        <div class="col-lg-4">
          <app-progress-bar [value]="tutorial.progressPercentage()" label="Progreso del tutorial" />
        </div>
      </div>

      <section class="section-card mb-4">
        <label class="form-label" for="lesson-search">Buscar lección</label>
        <input id="lesson-search" class="form-control" [value]="query()" (input)="query.set(asInput($event).value)" placeholder="Signals, formularios, routing…">
      </section>

      @if (tutorial.loading()) {
        <div class="section-card text-center py-5"><div class="spinner-border text-success" role="status"><span class="visually-hidden">Cargando tutorial</span></div></div>
      } @else {
        @if (tutorial.error(); as error) {
          <div class="alert alert-danger">{{ error }}</div>
        } @else {
          @for (level of levels; track level) {
            @if (lessonsByLevel(level).length > 0) {
            <h2 class="h3 mt-4">Nivel {{ level }}</h2>
            <div class="row g-3">
              @for (lesson of lessonsByLevel(level); track lesson.id) {
                <div class="col-md-6 col-xl-4">
                  <article class="section-card h-100 d-flex flex-column">
                    <div class="d-flex justify-content-between align-items-start gap-2">
                      <span class="badge badge-sj">Capítulo {{ lesson.order }}</span>
                      @if (tutorial.isCompleted(lesson.id)) { <span class="badge text-bg-success">Completada</span> }
                    </div>
                    <h3 class="h5 mt-3">{{ lesson.title }}</h3>
                    <p class="small text-muted-sj">{{ lesson.description }}</p>
                    <div class="small mb-3"><i class="bi bi-clock me-1"></i>{{ lesson.estimatedMinutes }} min · {{ lesson.objectives.length }} objetivos</div>
                    <a [routerLink]="['/tutorial', lesson.slug]" class="btn btn-sj-outline mt-auto">Abrir lección</a>
                  </article>
                </div>
              }
            </div>
            }
          }
          @if (filteredLessons().length === 0) {
            <div class="alert alert-light border mt-3">No hay lecciones que coincidan con la búsqueda.</div>
          }
        }
      }
    </div>
  `
})
export class TutorialIndexComponent {
  readonly tutorial = inject(TutorialService);
  readonly query = signal('');
  readonly levels: LessonLevel[] = ['inicial', 'intermedio', 'avanzado'];

  readonly filteredLessons = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.tutorial.lessons().filter((lesson) =>
      !q || lesson.title.toLowerCase().includes(q) || lesson.description.toLowerCase().includes(q) || lesson.objectives.join(' ').toLowerCase().includes(q)
    );
  });

  lessonsByLevel(level: LessonLevel) {
    return this.filteredLessons().filter((lesson) => lesson.level === level);
  }

  asInput(event: Event): HTMLInputElement {
    return event.target as HTMLInputElement;
  }
}
