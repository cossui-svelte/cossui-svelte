// Cloudflare Worker configuration, read by @sveltejs/adapter-cloudflare and by `cf`.
// https://developers.cloudflare.com/cf/projects/cloudflare-config/
//
// Production ships by pushing the `production` branch, which Cloudflare Workers Builds deploys
// (it sets WORKERS_CI=1). Local deploys are blocked in two ways:
// - `cf build` and `cf deploy` set CLOUDFLARE_CF_AUTH, so they stop here.
// - `cf deploy --prebuilt` does not read this file. A local `pnpm build` therefore names the
//   Worker `cossui-svelte-local`, so that its output cannot replace production.
import { defineConfig } from 'cf/config';
import process from 'node:process';

const isWorkersBuild = process.env.WORKERS_CI === '1';

if (process.env.CLOUDFLARE_CF_AUTH && !isWorkersBuild) {
  throw new Error(
    'Local deploys are disabled. To ship, merge to main, then run: git push origin main:production'
  );
}

export default defineConfig({
  worker: {
    name: isWorkersBuild ? 'cossui-svelte' : 'cossui-svelte-local',
    compatibilityDate: '2026-06-19',
    compatibilityFlags: ['nodejs_compat', 'nodejs_als'],
    assets: {
      runWorkerFirst: ['/api/*', '/_app/env.js', '/_app/env.script.js']
    },
    observability: {
      logs: { enabled: true, invocationLogs: false },
      traces: { enabled: false }
    }
  }
});
