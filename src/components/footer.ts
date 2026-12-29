import { h } from '../dom';
import type { LinkItem } from '../types';

/** Create the footer with the current year. */
export function createFooter(name: string, note: string, links: LinkItem[]): HTMLElement {
  const year = new Date().getFullYear();
  return h(
    'footer',
    { class: 'site-footer' },
    h(
      'div',
      { class: 'container footer-inner' },
      h('p', { class: 'footer-note' }, note),
      h(
        'div',
        { class: 'footer-meta' },
        h(
          'div',
          { class: 'footer-links' },
          ...links.map((link) =>
            h(
              'a',
              { href: link.href, target: '_blank', rel: 'noopener noreferrer' },
              link.label,
            ),
          ),
        ),
        h('p', { class: 'footer-copy' }, `© ${year} ${name}`),
      ),
    ),
  );
}
