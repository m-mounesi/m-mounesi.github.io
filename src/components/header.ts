import { h } from '../dom';
import type { LinkItem } from '../types';

export interface NavItem {
  label: string;
  id: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

/** Create the sticky header. Returns the header and the nav links for the scroll spy. */
export function createHeader(
  name: string,
  links: LinkItem[],
): { header: HTMLElement; navLinks: HTMLAnchorElement[]; onNavClick: () => void } {
  const navLinks: HTMLAnchorElement[] = [];
  const navList = h(
    'ul',
    { class: 'nav-list', id: 'primary-nav' },
    ...NAV_ITEMS.map((item) => {
      const link = h('a', { href: `#${item.id}`, class: 'nav-link' }, item.label);
      navLinks.push(link);
      return h('li', {}, link);
    }),
  );

  const toggle = h(
    'button',
    {
      type: 'button',
      class: 'nav-toggle',
      'aria-expanded': 'false',
      'aria-controls': 'primary-nav',
      'aria-label': 'Open menu',
    },
    h('span', { class: 'nav-toggle-bar' }),
    h('span', { class: 'nav-toggle-bar' }),
    h('span', { class: 'nav-toggle-bar' }),
  );

  const setOpen = (open: boolean): void => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    header.classList.toggle('nav-open', open);
  };

  const onNavClick = (): void => setOpen(false);

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  const initials = name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2);

  const header = h(
    'header',
    { class: 'site-header' },
    h(
      'div',
      { class: 'container header-inner' },
      h('a', { href: '#top', class: 'brand', 'aria-label': `${name} home` }, initials),
      h(
        'nav',
        { class: 'site-nav', 'aria-label': 'Primary' },
        navList,
        h(
          'div',
          { class: 'header-links' },
          ...links.map((link) =>
            h(
              'a',
              { href: link.href, target: '_blank', rel: 'noopener noreferrer' },
              link.label,
            ),
          ),
        ),
      ),
      toggle,
    ),
  );

  navList.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) onNavClick();
  });

  return { header, navLinks, onNavClick };
}
