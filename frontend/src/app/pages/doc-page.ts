import { Component } from '@angular/core';

import { Carousel } from '../carousel/carousel';
import { DOC_MENU } from '../carousel/menu-models';
import { HtmlFragment } from '../views/html-fragment';

@Component({
  selector: 'app-documentation-page',
  imports: [Carousel, HtmlFragment],
  template: `
    <app-carousel [menuItems]="menu">
      <ng-template let-data><app-html-fragment [data]="data" /></ng-template>
    </app-carousel>
  `,
})
export class DocumentationPage {
  protected readonly menu = DOC_MENU;
}
