type Attrs = Record<string, string>;
type Child = Node | string | null | undefined | false;

/** Create an element with attributes and children. Text children stay as text nodes. */
export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Attrs = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    node.setAttribute(key, value);
  }
  for (const child of children) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child);
  }
  return node;
}

/** Create an external link that opens in a new tab. */
export function externalLink(label: string, href: string, className = ''): HTMLAnchorElement {
  return h(
    'a',
    {
      href,
      target: '_blank',
      rel: 'noopener noreferrer',
      ...(className ? { class: className } : {}),
    },
    label,
  );
}
