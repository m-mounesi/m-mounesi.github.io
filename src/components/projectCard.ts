import { externalLink, h } from '../dom';
import type { Project } from '../types';

/** Create one project card. */
export function createProjectCard(project: Project): HTMLElement {
  const pointList = h(
    'ul',
    { class: 'card-points' },
    ...project.points.map((point) => h('li', {}, point)),
  );
  const stackList = h(
    'ul',
    { class: 'tag-list', 'aria-label': `${project.name} stack` },
    ...project.stack.map((item) => h('li', { class: 'tag' }, item)),
  );

  return h(
    'article',
    { class: 'card project-card' },
    h(
      'div',
      { class: 'project-head' },
      h('h3', { class: 'card-title' }, project.name),
      externalLink('View on GitHub ↗', project.href, 'card-link'),
    ),
    h('p', { class: 'card-text' }, project.description),
    pointList,
    stackList,
  );
}
