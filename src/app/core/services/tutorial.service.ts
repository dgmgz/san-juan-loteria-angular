import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Lesson } from '../models/tutorial.models';

const PROGRESS_KEY = 'san-juan-tutorial-progress-v1';

@Injectable({ providedIn: 'root' })
export class TutorialService {
  private readonly http = inject(HttpClient);
  private readonly lessonsSignal = signal<Lesson[]>([]);
  private readonly completedSignal = signal<string[]>(this.readProgress());

  readonly lessons = this.lessonsSignal.asReadonly();
  readonly completed = this.completedSignal.asReadonly();
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly completedCount = computed(() => this.completedSignal().length);
  readonly progressPercentage = computed(() => {
    const total = this.lessonsSignal().length;
    return total === 0 ? 0 : Math.round((this.completedSignal().length / total) * 100);
  });

  constructor() {
    this.http.get<Lesson[]>('assets/data/tutorial/lessons.json').subscribe({
      next: (lessons) => {
        this.lessonsSignal.set(lessons.sort((a, b) => a.order - b.order));
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No se ha podido cargar el índice del tutorial.');
        this.loading.set(false);
      }
    });
  }

  lessonBySlug(slug: string): Lesson | undefined {
    return this.lessonsSignal().find((lesson) => lesson.slug === slug);
  }

  adjacent(slug: string): { previous?: Lesson; next?: Lesson } {
    const lessons = this.lessonsSignal();
    const index = lessons.findIndex((lesson) => lesson.slug === slug);
    return {
      previous: index > 0 ? lessons[index - 1] : undefined,
      next: index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : undefined
    };
  }

  markCompleted(id: string): void {
    if (!this.completedSignal().includes(id)) {
      this.completedSignal.update((items) => [...items, id]);
      this.saveProgress();
    }
  }

  markPending(id: string): void {
    this.completedSignal.update((items) => items.filter((item) => item !== id));
    this.saveProgress();
  }

  isCompleted(id: string): boolean {
    return this.completedSignal().includes(id);
  }

  private readProgress(): string[] {
    try {
      return JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? '[]') as string[];
    } catch {
      return [];
    }
  }

  private saveProgress(): void {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(this.completedSignal()));
  }
}
