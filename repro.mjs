import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { createServer } from 'vite';

// 1. The published file points at a source map that is not in the package.
const pkg = dirname(createRequire(import.meta.url).resolve('@tanstack/angular-table/package.json'));
const entry = join(pkg, 'dist/fesm2022/tanstack-angular-table.mjs');
const comment = readFileSync(entry, 'utf8').trim().split('\n').at(-1);
console.log('last line of tanstack-angular-table.mjs:', comment);
console.log('tanstack-angular-table.mjs.map exists:', existsSync(`${entry}.map`));

// 2. Any tool that follows the comment fails. Vite logs a stack trace when it transforms the file,
//    as it does for SSR in Angular meta-frameworks (Analog) that bundle Angular packages.
//    Only the transform runs here; the module is not executed.
const server = await createServer({
  configFile: false,
  logLevel: 'warn',
  ssr: { noExternal: ['@tanstack/angular-table'] },
  server: { middlewareMode: true },
});
await server.environments.ssr.transformRequest(entry);
await server.close();
