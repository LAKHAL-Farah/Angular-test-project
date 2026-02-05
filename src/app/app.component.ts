import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular';
  currentView: string = 'suggestions';
  showUserStatusPopup: boolean = false;
  userStatus: 'online' | 'offline' | 'away' = 'online';

  onViewChanged(view: string) {
    this.currentView = view;
  }

  onUserStatusToggle() {
    this.showUserStatusPopup = !this.showUserStatusPopup;
  }

  onUserStatusChanged(status: 'online' | 'offline' | 'away') {
    this.userStatus = status;
  }
}
