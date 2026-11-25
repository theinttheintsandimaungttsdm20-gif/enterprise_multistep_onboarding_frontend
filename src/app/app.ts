import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private store = inject(Store);

  constructor() {
    (window as any).logStoreTree = () => {
      let snapshot: any;
      this.store.subscribe((state) => (snapshot = state)).unsubscribe();
      console.log('Current NgRx State Tree:', snapshot);
    };
  }
}