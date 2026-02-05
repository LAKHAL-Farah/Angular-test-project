import { Component } from '@angular/core';

interface User {
  id: number;
  name: string;
  status: 'active' | 'inactive' | 'pending';
}

@Component({
  selector: 'app-user-status',
  templateUrl: './user-status.component.html',
  styleUrls: ['./user-status.component.css']
})
export class UserStatusComponent {
  users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      status: 'active'
    },
    {
      id: 2,
      name: 'Jane Smith',
      status: 'inactive'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      status: 'pending'
    }
  ];
}
