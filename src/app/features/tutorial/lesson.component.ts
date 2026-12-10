import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { TutorialService } from '../../core/services/tutorial.service';
import { CodeBlockComponent } from '../../shared/components/code-block.component';
import { TutorialDemosComponent } from './tutorial-demos.component';

@Component({
  standalone: true,
  imports: [RouterLink, CodeBlockComponent, TutorialDemosComponent],
  template: `
    <div class="page-shell">
      @if (lesson(); as current) {
        <nav aria-label="breadcrumb" class="mb-3">
          <ol class="breadcrumb">
            <li class="breadcrumb-item"><a routerLink="/tutorial">Tutorial</a></li>
            <li class="breadcrumb-item active" aria-current="page">Capítulo {{ current.order }}</li>
          </ol>
        </nav>

        <div class="lesson-layout">
          <aside class="lesson-sidebar section-card" aria-label="Índice del tutorial">
            <h2 class="h5">Índice</h2>
            <div class="vstack gap-1">
              @for (item of tutorial.lessons(); track item.id) {
                <a [routerLink]="['/tutorial', item.slug]" class="small text-decoration-none d-flex gap-2 align-items-center" [class.fw-bold]="item.id === current.id">
                  <i class="bi" [class.bi-check-circle-fill]="tutorial.isCompleted(item.id)" [class.text-success]="tutorial.isCompleted(item.id)" [class.bi-circle]="!tutorial.isCompleted(item.id)" aria-hidden="true"></i>
                  <span>{{ item.order }}. {{ item.title }}</span>
                </a>
              }
            </div>
          </aside>

          <article class="lesson-content section-card">
            <header class="border-bottom pb-3 mb-4">
              <div class="d-flex flex-wrap gap-2 mb-2">
                <span class="badge badge-sj">Nivel {{ current.level }}</span>
                <span class="badge text-bg-light border">{{ current.estimatedMinutes }} minutos</span>
                @for (feature of current.relatedFeatures; track feature) { <span class="badge text-bg-secondary">{{ feature }}</span> }
              </div>
              <h1>{{ current.order }}. {{ current.title }}</h1>
              <p class="lead mb-0">{{ current.description }}</p>
            </header>

            <section class="card-soft mb-4">
              <h2 class="h4">Objetivos de aprendizaje</h2>
              <ul class="mb-0">@for (objective of current.objectives; track objective) { <li>{{ objective }}</li> }</ul>
              @if (current.prerequisites.length > 0) {
                <h3 class="h6 mt-3">Prerrequisitos</h3>
                <p class="small mb-0">{{ current.prerequisites.join(' · ') }}</p>
              }
            </section>

            @for (section of current.sections; track section.heading) {
              <section class="mb-4">
                <h2>{{ section.heading }}</h2>
                @for (paragraph of section.body; track paragraph) { <p>{{ paragraph }}</p> }
                @if (section.list) {
                  <ul>@for (item of section.list; track item) { <li>{{ item }}</li> }</ul>
                }
                @if (section.code; as code) {
                  <app-code-block [code]="code.content" [language]="code.language" [title]="code.title" />
                  <p class="small text-muted-sj mt-2">El ejemplo reproduce o simplifica código incluido en el proyecto entregado.</p>
                }
              </section>
            }

            @if (current.demo) {
              <section class="mb-4">
                <h2>Demostración interactiva</h2>
                <app-tutorial-demos [demo]="current.demo" />
              </section>
            }

            <section class="mb-4">
              <h2>Errores habituales y buenas prácticas</h2>
              <ul>
                <li>No confundir un ejemplo aislado del tutorial con las reglas de negocio completas de la aplicación.</li>
                <li>No copiar fragmentos sin comprobar las importaciones y el contexto del componente.</li>
                <li>Comprobar siempre el resultado en el navegador y, cuando exista, mediante pruebas automatizadas.</li>
              </ul>
            </section>

            <section class="border-top pt-3 mb-4">
              <h2 class="h4">Referencias</h2>
              <ul class="small">
                @for (reference of current.references; track reference.url) { <li><a [href]="reference.url" target="_blank" rel="noopener noreferrer">{{ reference.label }}</a></li> }
              </ul>
            </section>

            <footer class="d-flex flex-column flex-md-row gap-2 justify-content-between border-top pt-3">
              <div>
                @if (adjacent().previous; as previous) { <a class="btn btn-outline-secondary" [routerLink]="['/tutorial', previous.slug]"><i class="bi bi-arrow-left me-1"></i>{{ previous.title }}</a> }
              </div>
              <div class="d-flex gap-2">
                <button type="button" class="btn" [class.btn-success]="!tutorial.isCompleted(current.id)" [class.btn-outline-success]="tutorial.isCompleted(current.id)" (click)="toggleCompleted(current.id)">
                  {{ tutorial.isCompleted(current.id) ? 'Marcar como pendiente' : 'Marcar como completada' }}
                </button>
                @if (adjacent().next; as next) { <a class="btn btn-sj-primary" [routerLink]="['/tutorial', next.slug]">{{ next.title }}<i class="bi bi-arrow-right ms-1"></i></a> }
              </div>
            </footer>
          </article>
        </div>
      } @else {
        <div class="section-card text-center py-5">
          @if (tutorial.loading()) {
            <div class="spinner-border text-success" role="status"><span class="visually-hidden">Cargando lección</span></div>
          } @else {
            <h1 class="h3">Lección no encontrada</h1>
            <p>La ruta solicitada no corresponde a ninguna lección publicada en el tutorial.</p>
            <a routerLink="/tutorial" class="btn btn-sj-primary">Volver al índice</a>
          }
        </div>
      }
    </div>
  `
})
export class LessonComponent {
  readonly tutorial = inject(TutorialService);
  private readonly route = inject(ActivatedRoute);
  private readonly slug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')), { initialValue: '' });

  readonly lesson = computed(() => this.tutorial.lessonBySlug(this.slug()));
  readonly adjacent = computed(() => this.tutorial.adjacent(this.slug()));

  toggleCompleted(id: string): void {
    if (this.tutorial.isCompleted(id)) this.tutorial.markPending(id); else this.tutorial.markCompleted(id);
  }
}
