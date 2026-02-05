import { Component, Output, EventEmitter, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Input() userStatus: 'online' | 'offline' | 'away' = 'online';
  @Output() viewChanged = new EventEmitter<string>();
  @Output() userStatusToggle = new EventEmitter<void>();
  currentView: string = 'suggestions';

  constructor(private router: Router) {}

  changeView(view: string) {
    this.currentView = view;
    this.viewChanged.emit(view);
  }

  toggleStatusView() {
    const nextView = this.currentView === 'status' ? 'suggestions' : 'status';
    this.changeView(nextView);
  }

  toggleUserStatus() {
    this.userStatusToggle.emit();
  }

  getStatusColor(): string {
    switch (this.userStatus) {
      case 'online':
        return '#31a24c';
      case 'away':
        return '#ffa500';
      case 'offline':
        return '#8a8d91';
      default:
        return '#8a8d91';
    }
  }
}
