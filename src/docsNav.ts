// The docs: the Overview at /docs/, then its groups in order, each naming
// its pages by their file in src/content/docs (`agents/mcp` is
// agents/mcp.md), served at /docs/<name>/. A page listed here appears in the
// sidebar, the Overview and the product page's links only once its file
// exists, so nothing links to a page not written yet. Previous and Next at a
// page's foot follow this order.
export const docsNav: { label: string; pages: string[] }[] = [
  { label: 'Get started', pages: ['install', 'sign-in'] },
  { label: 'Your realm', pages: ['sources', 'files', 'logs', 'events', 'screens', 'labels'] },
  { label: 'Sharing', pages: ['collaborations', 'masks'] },
  { label: 'AI agents', pages: ['agents', 'cohort-ai', 'agents/mcp'] },
  { label: 'Realm API', pages: ['api', 'api/settings', 'api/actions', 'api/queries', 'api/mcp', 'api/workflows'] },
  { label: 'Command line', pages: ['cli', 'cli/serve', 'cli/commands'] },
  { label: 'Hosting', pages: ['hosting/hub', 'hosting/web-app'] },
];

export const docsHome = '/docs/';
export const docsHref = (page: string) => `/docs/${page}/`;
