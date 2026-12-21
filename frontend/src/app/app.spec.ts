import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { OverlayContainer } from '@angular/cdk/overlay';

import { Carousel } from './carousel/carousel';
import { Navigation } from './navigation/navigation';
import { navigationConfig } from './navigation/navigation.config';
import { HtmlFragment } from './views/html-fragment';

async function settle(fixture: { whenStable(): Promise<unknown> }) {
  await new Promise((resolve) => setTimeout(resolve));
  await fixture.whenStable();
}

function setup() {
  TestBed.configureTestingModule({
    providers: [provideRouter([])],
  });
}

/** Replaces fetch with canned responses; returns a function that restores it. */
function stubFetch(routes: Record<string, { body: string; type: string }>) {
  const original = globalThis.fetch;

  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const route = routes[String(input)];
    if (!route) return new Response('not found', { status: 404 });
    return new Response(route.body, { status: 200, headers: { 'content-type': route.type } });
  }) as typeof fetch;

  return () => {
    globalThis.fetch = original;
  };
}

@Component({
  selector: 'app-test-host',
  imports: [Carousel, HtmlFragment],
  template: `
    <app-carousel [menuItems]="menu">
      <ng-template let-data><app-html-fragment [data]="data" /></ng-template>
    </app-carousel>
  `,
})
class TestHost {
  protected readonly menu = [
    { id: 'examples', label: 'Examples', endpoint: '/api/examples/list' },
  ];
}

describe('Navigation', () => {
  it('renders links and opens nested menus', async () => {
    setup();
    const fixture = TestBed.createComponent(Navigation);
    fixture.componentRef.setInput('model', navigationConfig);
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    const links = Array.from(el.querySelectorAll('a')).map((a) => a.textContent?.trim());
    expect(links).toEqual(['Home', 'Github', 'Profile']);

    const toggle = Array.from(el.querySelectorAll<HTMLButtonElement>('button')).find((b) =>
      b.textContent?.includes('Documents'),
    )!;
    toggle.click();
    await fixture.whenStable();

    const overlay = TestBed.inject(OverlayContainer).getContainerElement();
    expect(overlay.textContent).toContain('HTML');
    expect(overlay.textContent).toContain('Markdown');
    expect(overlay.textContent).toContain('PDF');
  });
});

describe('Carousel', () => {
  it('loads the submenu, then renders the selected item with the projected template', async () => {
    setup();
    const restore = stubFetch({
      '/api/examples/list': {
        body: JSON.stringify({ result: ['one', { name: 'two' }] }),
        type: 'application/json',
      },
      '/api/examples/two': { body: '<p id="frag">Hello</p>', type: 'text/html' },
    });

    try {
      const fixture = TestBed.createComponent(TestHost);
      await fixture.whenStable();

      const el: HTMLElement = fixture.nativeElement;
      el.querySelector<HTMLElement>('.menu button')!.click();
      await settle(fixture);

      const buttons = Array.from(el.querySelectorAll('app-carousel-submenu .items button')).map(
        (b) => b.textContent?.trim(),
      );
      expect(buttons).toEqual(['one', 'two']);

      el.querySelectorAll<HTMLElement>('app-carousel-submenu .items button')[1].click();
      await settle(fixture);

      expect(el.querySelector('app-html-fragment #frag')?.textContent).toBe('Hello');

      // clicking the active menu button again closes the submenu
      el.querySelector<HTMLElement>('.menu button')!.click();
      await fixture.whenStable();
      expect(el.querySelector('app-carousel-submenu')).toBeNull();
    } finally {
      restore();
    }
  });
});
