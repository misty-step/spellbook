import index from '../.generated/skill-index.json';
import { createWorker } from '../src/lib/site-worker.mjs';
import { version } from '../../package.json';

const worker = createWorker({ index, version });

export default {
  fetch: (request, env, ctx) => worker.fetch(request, env, ctx),
};
