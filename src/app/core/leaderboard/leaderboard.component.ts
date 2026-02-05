import { Component, OnInit } from '@angular/core';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';

interface LeaderboardUser {
  id: number;
  name: string;
  avatar: string;
  score: number;
  rank: number;
  previousRank: number;
  badge?: string;
}

type TimeFilter = 'weekly' | 'monthly' | 'alltime';
type CategoryFilter = 'active' | 'liked' | 'rising';

@Component({
  selector: 'app-leaderboard',
  templateUrl: './leaderboard.component.html',
  styleUrls: ['./leaderboard.component.css'],
  animations: [
    trigger('listAnimation', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateX(-50px)' }),
          stagger(80, [
            animate('500ms cubic-bezier(0.35, 0, 0.25, 1)', 
              style({ opacity: 1, transform: 'translateX(0)' }))
          ])
        ], { optional: true })
      ])
    ]),
    trigger('filterAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.8)' }),
        animate('300ms cubic-bezier(0.35, 0, 0.25, 1)', 
          style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class LeaderboardComponent implements OnInit {
  users: LeaderboardUser[] = [];
  timeFilter: TimeFilter = 'weekly';
  categoryFilter: CategoryFilter = 'active';
  Math = Math;

  // Sample data for different categories
  private activeUsers: LeaderboardUser[] = [
    { id: 1, name: 'Sarah Miller', avatar: 'SM', score: 2450, rank: 1, previousRank: 2, badge: '🔥' },
    { id: 2, name: 'Alex Chen', avatar: 'AC', score: 2340, rank: 2, previousRank: 1, badge: '⚡' },
    { id: 3, name: 'Maya Patel', avatar: 'MP', score: 2180, rank: 3, previousRank: 3, badge: '✨' },
    { id: 4, name: 'James Wilson', avatar: 'JW', score: 1920, rank: 4, previousRank: 5 },
    { id: 5, name: 'Emma Brown', avatar: 'EB', score: 1850, rank: 5, previousRank: 4 },
    { id: 6, name: 'Lucas Garcia', avatar: 'LG', score: 1720, rank: 6, previousRank: 6 },
    { id: 7, name: 'Olivia Taylor', avatar: 'OT', score: 1650, rank: 7, previousRank: 8 },
    { id: 8, name: 'Noah Anderson', avatar: 'NA', score: 1580, rank: 8, previousRank: 7 }
  ];

  private likedUsers: LeaderboardUser[] = [
    { id: 3, name: 'Maya Patel', avatar: 'MP', score: 3200, rank: 1, previousRank: 1, badge: '💎' },
    { id: 1, name: 'Sarah Miller', avatar: 'SM', score: 2890, rank: 2, previousRank: 3, badge: '🌟' },
    { id: 5, name: 'Emma Brown', avatar: 'EB', score: 2650, rank: 3, previousRank: 2, badge: '💫' },
    { id: 2, name: 'Alex Chen', avatar: 'AC', score: 2420, rank: 4, previousRank: 4 },
    { id: 7, name: 'Olivia Taylor', avatar: 'OT', score: 2180, rank: 5, previousRank: 6 },
    { id: 4, name: 'James Wilson', avatar: 'JW', score: 1990, rank: 6, previousRank: 5 },
    { id: 6, name: 'Lucas Garcia', avatar: 'LG', score: 1840, rank: 7, previousRank: 7 },
    { id: 8, name: 'Noah Anderson', avatar: 'NA', score: 1720, rank: 8, previousRank: 8 }
  ];

  private risingUsers: LeaderboardUser[] = [
    { id: 7, name: 'Olivia Taylor', avatar: 'OT', score: 850, rank: 1, previousRank: 8, badge: '🚀' },
    { id: 4, name: 'James Wilson', avatar: 'JW', score: 720, rank: 2, previousRank: 6, badge: '📈' },
    { id: 6, name: 'Lucas Garcia', avatar: 'LG', score: 680, rank: 3, previousRank: 7, badge: '⭐' },
    { id: 1, name: 'Sarah Miller', avatar: 'SM', score: 590, rank: 4, previousRank: 3 },
    { id: 5, name: 'Emma Brown', avatar: 'EB', score: 540, rank: 5, previousRank: 5 },
    { id: 2, name: 'Alex Chen', avatar: 'AC', score: 480, rank: 6, previousRank: 4 },
    { id: 3, name: 'Maya Patel', avatar: 'MP', score: 420, rank: 7, previousRank: 2 },
    { id: 8, name: 'Noah Anderson', avatar: 'NA', score: 380, rank: 8, previousRank: 1 }
  ];

  ngOnInit() {
    this.updateLeaderboard();
  }

  setTimeFilter(filter: TimeFilter) {
    this.timeFilter = filter;
    this.updateLeaderboard();
  }

  setCategoryFilter(filter: CategoryFilter) {
    this.categoryFilter = filter;
    this.updateLeaderboard();
  }

  updateLeaderboard() {
    switch (this.categoryFilter) {
      case 'active':
        this.users = [...this.activeUsers];
        break;
      case 'liked':
        this.users = [...this.likedUsers];
        break;
      case 'rising':
        this.users = [...this.risingUsers];
        break;
    }
  }

  getRankChange(user: LeaderboardUser): number {
    return user.previousRank - user.rank;
  }

  isTopThree(rank: number): boolean {
    return rank <= 3;
  }

  getCategoryLabel(): string {
    switch (this.categoryFilter) {
      case 'active': return 'Most Active';
      case 'liked': return 'Most Liked';
      case 'rising': return 'Rising Stars';
      default: return '';
    }
  }
}
