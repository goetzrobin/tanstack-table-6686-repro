# @tanstack/angular-table: missing source map

Repro for https://github.com/TanStack/table/issues/6686.

`@tanstack/angular-table` 9.3.2 publishes `dist/fesm2022/tanstack-angular-table.mjs` with a
`//# sourceMappingURL=tanstack-angular-table.mjs.map` comment, but the package contains no `.map`
file. Tools that follow the comment fail. Vite logs a stack trace when it transforms the file, as it
does for SSR in Angular meta-frameworks that bundle Angular packages (for example Analog).

Run:

```bash
npm install
npm start
```

Output:

```
last line of tanstack-angular-table.mjs: //# sourceMappingURL=tanstack-angular-table.mjs.map
tanstack-angular-table.mjs.map exists: false
[vite] (ssr) Failed to load source map for .../node_modules/@tanstack/angular-table/dist/fesm2022/tanstack-angular-table.mjs.
Error: An error occurred while trying to read the map file at tanstack-angular-table.mjs.map
Error: ENOENT: no such file or directory, open '.../tanstack-angular-table.mjs.map'
```
