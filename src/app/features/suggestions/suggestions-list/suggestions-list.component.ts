import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionsService } from '../suggestions.service';

@Component({
  selector: 'app-suggestions-list',
  templateUrl: './suggestions-list.component.html',
  styleUrls: ['./suggestions-list.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule]
})
export class SuggestionsListComponent {
  searchTerm: string = '';

  constructor(private router: Router, private suggestionsService: SuggestionsService) {}

  get suggestions(): Suggestion[] {
    return this.suggestionsService.getSuggestions();
  }

  // Filtered list for search
  get filteredSuggestions(): Suggestion[] {
    const term = this.searchTerm.toLowerCase();
    return this.suggestions.filter(
      (s) =>
        s.title.toLowerCase().includes(term) ||
        s.category.toLowerCase().includes(term) ||
        s.description.toLowerCase().includes(term)
    );
  }

  // Called when search term changes
  onSearchChange() {
    // Real-time filtering happens automatically via getter
  }

  // Navigate to detail view
  viewDetails(id: number) {
    this.router.navigate(['/suggestions', id]);
  }

  addSuggestion() {
    this.router.navigate(['/suggestions', 'new']);
  }

  // Handler used by the template to toggle like for a suggestion
  onLike(s: Suggestion) {
    s.toggleLike();
  }

  // Handler used by the template to toggle favorite for a suggestion
  onToggleFavorite(s: Suggestion) {
    s.toggleFavorite();
  }

  // Map suggestion.status to a CSS class name or object usable by ngClass
  statusClass(s: Suggestion): { [klass: string]: boolean } {
    return {
      accepted: s.status === 'acceptee',
      rejected: s.status === 'refusee',
      pending: s.status === 'en_attente'
    };
  }
}

