import { h } from '../dom';

export interface SectionOptions {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
}

/** Create a page section with a heading block and a body container. */
export function createSection(options: SectionOptions): { section: HTMLElement; body: HTMLElement } {
  const body = h('div', { class: 'section-body' });
  const head = h(
    'header',
    { class: 'section-head' },
    h('p', { class: 'eyebrow' }, options.eyebrow),
    h('h2', { class: 'section-title' }, options.title),
    options.intro ? h('p', { class: 'section-intro' }, options.intro) : null,
  );
  const section = h(
    'section',
    { id: options.id, class: 'section', 'aria-labelledby': `${options.id}-title` },
    h('div', { class: 'container' }, head, body),
  );
  const title = head.querySelector('h2');
  if (title) title.id = `${options.id}-title`;
  return { section, body };
}
