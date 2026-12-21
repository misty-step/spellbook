import index from '../.generated/skill-index.json';
import { createWorker } from '../src/lib/site-worker.mjs';
import { version } from '../../package.json';
import catalog from '../../catalog.json';
import projectSkills from '../../project-skills.json';

const worker = createWorker({ index, version, catalog, projectSkills });

export default {
  fetch: (request, env, ctx) => worker.fetch(request, env, ctx),
};
