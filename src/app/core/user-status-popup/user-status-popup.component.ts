import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';

interface UserProfile {
  id: number;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  lastSeen?: string;
}

@Component({
  selector: 'app-user-status-popup',
  templateUrl: './user-status-popup.component.html',
  styleUrls: ['./user-status-popup.component.css'],
  animations: [
    trigger('popupAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.8) translateY(-10px)' }),
        animate('300ms cubic-bezier(0.34, 1.56, 0.64, 1)', 
          style({ opacity: 1, transform: 'scale(1) translateY(0)' }))
      ]),
      transition(':leave', [
        animate('200ms ease-in', 
          style({ opacity: 0, transform: 'scale(0.8) translateY(-10px)' }))
      ])
    ])
  ]
})
export class UserStatusPopupComponent implements OnInit {
  @Input() showPopup: boolean = false;
  @Input() currentStatus: 'online' | 'offline' | 'away' = 'online';
  @Output() onClose = new EventEmitter<void>();
  @Output() statusChanged = new EventEmitter<'online' | 'offline' | 'away'>();

  currentUser: UserProfile = {
    id: 1,
    name: 'John Doe',
    avatar: 'JD',
    status: 'online',
    lastSeen: 'now'
  };

  ngOnInit(): void {
    this.currentUser.status = this.currentStatus;
  }

  closePopup() {
    this.onClose.emit();
  }

  setStatus(status: 'online' | 'offline' | 'away') {
    this.currentUser.status = status;
    this.statusChanged.emit(status);
    
    // Update lastSeen time
    const now = new Date();
    if (status === 'online') {
      this.currentUser.lastSeen = 'now';
    } else if (status === 'away') {
      this.currentUser.lastSeen = '5 minutes ago';
    } else {
      this.currentUser.lastSeen = now.toLocaleTimeString();
    }
  }

  getStatusColor(): string {
    switch (this.currentUser.status) {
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

  getStatusLabel(): string {
    switch (this.currentUser.status) {
      case 'online':
        return 'Online';
      case 'away':
        return 'Away';
      case 'offline':
        return 'Offline';
      default:
        return 'Unknown';
    }
  }
}
