import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-code-block',
  standalone: true,
  template: `
    <figure class="code-block">
      <figcaption class="code-block-header">
        <span>{{ title() }} · {{ language() }}</span>
        <button type="button" class="btn btn-sm btn-outline-light" (click)="copy()">
          <i class="bi" [class.bi-check2]="copied()" [class.bi-clipboard]="!copied()" aria-hidden="true"></i>
          {{ copied() ? 'Copiado' : 'Copiar' }}
        </button>
      </figcaption>
      <pre><code>{{ code() }}</code></pre>
    </figure>
  `
})
export class CodeBlockComponent {
  readonly code = input.required<string>();
  readonly language = input('typescript');
  readonly title = input('Ejemplo');
  readonly copied = signal(false);

  async copy(): Promise<void> {
    await navigator.clipboard.writeText(this.code());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1600);
  }
}
