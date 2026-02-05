import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Output() viewChanged = new EventEmitter<string>();
  currentView: string = 'suggestions';

  changeView(view: string) {
    this.currentView = view;
    this.viewChanged.emit(view);
  }
}
