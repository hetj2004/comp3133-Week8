import { Component, signal } from '@angular/core';
import { HeroesComponent } from './heroes/heroes';

@Component({
  selector: 'app-root',
  imports: [HeroesComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Lab 08 - Angular Data Binding & Directives');
}