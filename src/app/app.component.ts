import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular';
  currentView: string = 'suggestions';

  onViewChanged(view: string) {
    this.currentView = view;
  }
}
