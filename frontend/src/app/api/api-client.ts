import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiClient {
  private readonly http = inject(HttpClient);

  /**
   * Fetch a resource and parse it by content type: JSON when the server
   * says so, plain text (e.g. an HTML fragment) otherwise.
   */
  fetchResource<T = unknown>(endpoint: string): Observable<T> {
    return this.http
      .get(endpoint, { observe: 'response', responseType: 'text' })
      .pipe(
        map((response) => {
          const body = response.body ?? '';
          const contentType = response.headers.get('content-type') ?? '';

          return (
            contentType.includes('application/json') ? JSON.parse(body) : body
          ) as T;
        }),
      );
  }
}

export function errorMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    return `Request failed: ${error.status}`;
  }

  return error instanceof Error ? error.message : String(error);
}
