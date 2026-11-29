// Self-describing service docs (foundations: Self-describing apps by default).
// GET /llms.txt and GET /openapi.json are generated from the Worker's own route table, so a
// route cannot ship undocumented and a documented route cannot silently disappear.

const TEXT = { 'Content-Type': 'text/plain; charset=utf-8' };
const JSON_TYPE = { 'Content-Type': 'application/json; charset=utf-8' };
const SHARED = { 'Cache-Control': 'public, max-age=300', 'X-Content-Type-Options': 'nosniff', 'Access-Control-Allow-Origin': '*' };

const operationId = (method, path) => method.toLowerCase() + path.split(/[^a-zA-Z0-9]+/).filter(Boolean).map((part) => part[0].toUpperCase() + part.slice(1)).join('');

export function openapiDocument(routes, { origin, title, version, description }) {
  const paths = {};
  for (const route of routes) {
    const operations = {};
    for (const method of route.methods) {
      const operation = {
        operationId: operationId(method, route.path),
        summary: route.summary,
        tags: [route.tag],
        security: [],
        responses: Object.fromEntries(Object.entries(route.responses).map(([status, response]) => [status, {
          description: response.description,
          ...(response.contentType && method !== 'HEAD' ? { content: { [response.contentType]: response.schema ? { schema: response.schema } : {} } } : {}),
          ...(response.headers ? { headers: response.headers } : {}),
        }])),
      };
      if (route.description) operation.description = route.description;
      if (route.request && method !== 'GET' && method !== 'HEAD') {
        operation.requestBody = {
          required: true,
          content: { [route.request.contentType]: { schema: route.request.schema, ...(route.request.example ? { example: route.request.example } : {}) } },
        };
      }
      operations[method.toLowerCase()] = operation;
    }
    paths[route.path] = operations;
  }
  return {
    openapi: '3.1.0',
    info: { title, version, description },
    servers: [{ url: origin }],
    security: [],
    tags: [...new Set(routes.map((route) => route.tag))].map((name) => ({ name })),
    paths,
  };
}

export function llmsText(routes, { origin, name, summary, notes = [], quickstart = [], documents = null }) {
  const lines = [
    `# ${name}`,
    '',
    `> ${summary}`,
    '',
    `Base URL: ${origin}`,
    'Auth: none. Every route is public and unauthenticated; send no Authorization header and no API key.',
    `OpenAPI: ${origin}/openapi.json`,
    ...notes,
    '',
    '## Quickstart',
    '',
    ...quickstart.map((command) => command.replaceAll('{origin}', origin)),
    '',
    '## Routes',
    '',
    ...routes.map((route) => `- ${route.methods.join(', ')} ${origin}${route.path}: ${route.summary}`),
  ];
  lines.push('', '## Documents', '');
  if (documents?.length) {
    for (const doc of documents) {
      const raw = doc.source?.path ? `; raw Markdown ${origin}/source/${doc.source.path}` : '';
      lines.push(`- [${doc.title}](${origin}${doc.url}): ${doc.kind}${raw}`);
    }
  } else {
    lines.push(`- Document catalog temporarily unavailable; fetch ${origin}/content-index.json`);
  }
  return `${lines.join('\n')}\n`;
}

export function discoveryResponse(request, body, kind) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(JSON.stringify({ status: 'error', reason: 'method_not_allowed' }), {
      status: 405,
      headers: { ...JSON_TYPE, 'Cache-Control': 'no-store', Allow: 'GET, HEAD' },
    });
  }
  return new Response(request.method === 'HEAD' ? null : body, { status: 200, headers: { ...(kind === 'text' ? TEXT : JSON_TYPE), ...SHARED } });
}
