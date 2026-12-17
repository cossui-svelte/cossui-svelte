// Blocks `wrangler deploy` from a local machine. Production ships by pushing the `production`
// branch, which Cloudflare Workers Builds deploys (it sets WORKERS_CI=1).
//
// - `--install` runs after `vite build`. Wrangler deploys the config that the build generates, not
//   wrangler.jsonc, and that config drops `build`, so this adds the guard to it.
// - Without arguments it is the guard: Wrangler runs it as `build.command`.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import process from 'node:process';

if (process.argv.includes('--install')) {
  const redirect = '.wrangler/deploy/config.json';
  const { configPath } = JSON.parse(readFileSync(redirect, 'utf8'));
  const generated = resolve(redirect, '..', configPath);
  const config = JSON.parse(readFileSync(generated, 'utf8'));
  config.build = { command: `node "${import.meta.filename}"` };
  writeFileSync(generated, JSON.stringify(config));
} else if (
  ['deploy', 'versions upload'].includes(process.env.WRANGLER_COMMAND) &&
  process.env.WORKERS_CI !== '1'
) {
  console.error(
    'Local deploys are disabled. To ship, merge to main, then run: git push origin main:production'
  );
  process.exit(1);
}
