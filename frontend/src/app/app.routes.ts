import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';
import { catchError, of } from 'rxjs';

import { ApiClient, errorMessage } from './api/api-client';
import { DocumentationPage } from './pages/doc-page';
import { HtmlFragment } from './views/html-fragment';

const title = 'AQL Docs';

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * Fetches an HTML fragment before the route activates. The result is bound to
 * HtmlFragment's `data` input by withComponentInputBinding().
 */
const remoteHtml =
  (endpoint: string): ResolveFn<string> =>
  () =>
    inject(ApiClient)
      .fetchResource<string>(endpoint)
      .pipe(
        catchError((error) =>
          of(`<p role="alert">Error: ${escapeHtml(errorMessage(error))}</p>`),
        ),
      );

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title,
    component: HtmlFragment,
    resolve: { data: remoteHtml('/api/getting-started') },
  },
  {
    path: 'language',
    title,
    component: HtmlFragment,
    resolve: { data: remoteHtml('/api/query-language') },
  },
  { path: 'samples', title, component: DocumentationPage },
  { path: '**', redirectTo: '' },
];
