import './styles.css';
import { externalLink, h } from './dom';
import { profile } from './data/profile';
import { NAV_ITEMS, createHeader } from './components/header';
import { createSection } from './components/section';
import { createProjectCard } from './components/projectCard';
import { createFooter } from './components/footer';

function buildHero(): HTMLElement {
  return h(
    'section',
    { class: 'hero', id: 'top' },
    h(
      'div',
      { class: 'container' },
      h('p', { class: 'eyebrow' }, profile.role),
      h('h1', { class: 'hero-title' }, profile.name),
      h('p', { class: 'hero-tagline' }, profile.tagline),
      h(
        'div',
        { class: 'hero-actions' },
        ...profile.links.map((link, index) =>
          externalLink(link.label, link.href, index === 0 ? 'btn btn-primary' : 'btn'),
        ),
      ),
    ),
  );
}

function buildAbout(): HTMLElement {
  const { section, body } = createSection({
    id: 'about',
    eyebrow: '01',
    title: 'About',
  });
  body.append(h('p', { class: 'lead' }, profile.about[0] ?? ''));
  for (const paragraph of profile.about.slice(1)) {
    body.append(h('p', { class: 'body-text' }, paragraph));
  }
  return section;
}

function buildProjects(): HTMLElement {
  const { section, body } = createSection({
    id: 'projects',
    eyebrow: '02',
    title: 'Selected projects',
    intro: 'Backend systems I have built and keep refining.',
  });
  body.append(
    h('div', { class: 'card-grid' }, ...profile.projects.map((p) => createProjectCard(p))),
  );
  return section;
}

function buildSkills(): HTMLElement {
  const { section, body } = createSection({
    id: 'skills',
    eyebrow: '03',
    title: 'Core stack',
    intro: 'The tools and ideas I use most.',
  });
  body.append(
    h(
      'dl',
      { class: 'skill-grid' },
      ...profile.skills.flatMap((group) => [
        h(
          'div',
          { class: 'skill-group' },
          h('dt', { class: 'skill-area' }, group.area),
          h(
            'dd',
            { class: 'skill-items' },
            h(
              'ul',
              { class: 'tag-list' },
              ...group.items.map((item) => h('li', { class: 'tag' }, item)),
            ),
          ),
        ),
      ]),
    ),
  );
  return section;
}

function buildContact(): HTMLElement {
  const { section, body } = createSection({
    id: 'contact',
    eyebrow: '04',
    title: 'Contact',
  });
  body.append(
    h('p', { class: 'lead' }, profile.collaboration),
    h(
      'div',
      { class: 'hero-actions' },
      ...profile.links.map((link, index) =>
        externalLink(link.label, link.href, index === 0 ? 'btn btn-primary' : 'btn'),
      ),
    ),
  );
  return section;
}

function watchSections(navLinks: HTMLAnchorElement[]): void {
  const linkById = new Map<string, HTMLAnchorElement>();
  for (const item of NAV_ITEMS) {
    const link = navLinks.find((a) => a.getAttribute('href') === `#${item.id}`);
    if (link) linkById.set(item.id, link);
  }

  const setActive = (id: string): void => {
    for (const [sectionId, link] of linkById) {
      link.classList.toggle('is-active', sectionId === id);
      if (sectionId === id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };

  const targets = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
    (el): el is HTMLElement => el !== null,
  );
  if (targets.length === 0 || !('IntersectionObserver' in window)) return;

  const visible = new Map<string, number>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      }
      let bestId = '';
      let bestRatio = 0;
      for (const item of NAV_ITEMS) {
        const ratio = visible.get(item.id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = item.id;
        }
      }
      setActive(bestId);
    },
    { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
  );
  targets.forEach((target) => observer.observe(target));
}

function mount(): void {
  const root = document.getElementById('app');
  if (!root) return;

  const { header, navLinks } = createHeader(profile.name, profile.links);
  const main = h(
    'main',
    { id: 'main', tabindex: '-1' },
    buildHero(),
    buildAbout(),
    buildProjects(),
    buildSkills(),
    buildContact(),
  );
  const footer = createFooter(profile.name, profile.footerNote, profile.links);

  root.replaceChildren(header, main, footer);
  watchSections(navLinks);
}

mount();
