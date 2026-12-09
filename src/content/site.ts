export const site = {
  // While true, the public build shows only the construction page (with a link to the
  // blog), unless the visitor has the preview key (lib/preview.ts). `bun dev` still
  // shows the site; add ?construction to see the page there.
  underConstruction: true,
  // Left empty on purpose: the name is redacted for now. Set it to show it.
  name: '',
  // Length of the redaction bar, in characters, while `name` is empty.
  redactedLength: 7,
  greeting: 'hello; i am',
  intro:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  links: {
    blog: '/blog/',
  },
  // Placeholder contact details until the mechanics are done.
  contact: {
    email: 'hello@example.com',
    links: [
      { label: 'GitHub', href: '#' },
      { label: 'LinkedIn', href: '#' },
      { label: 'Resume', href: '#' },
      { label: 'X', href: '#' },
    ],
  },
}
