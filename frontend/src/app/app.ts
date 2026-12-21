import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { appNavigation } from './app-navigation';
import { Navigation } from './navigation/navigation';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navigation],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly navigation = appNavigation;
}
