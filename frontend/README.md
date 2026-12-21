# AQL Docs frontend (Angular 22)

Angular 22 + Angular Material, standalone components and signals.

| Route       | Content                                          |
| ----------- | ------------------------------------------------ |
| `/`         | HTML fragment from `/api/getting-started`        |
| `/language` | HTML fragment from `/api/query-language`         |
| `/samples`  | Carousel menu (Examples / Scripts / Sources)     |

```bash
npm install
npm run dev     # ng serve on 0.0.0.0:5173
npm test
npm run build   # output in dist/aql-docs-frontend/browser
```

This is a single-page app: the web server must serve `index.html` for
`/language` and `/samples` (SPA fallback).
