import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestions-list',
  templateUrl: './suggestions-list.component.html',
  styleUrls: ['./suggestions-list.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class SuggestionsListComponent {
  searchTerm: string = '';

  suggestions: Suggestion[] = [
    new Suggestion({
      id: 1,
      title: 'Organiser une journée team building',
      description:
        "Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l'équipe.",
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes: 10,
    }),
    new Suggestion({
      id: 2,
      title: 'Améliorer le système de réservation',
      description:
        'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.',
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes: 0,
    }),
    new Suggestion({
      id: 3,
      title: 'Créer un système de récompenses',
      description:
        "Mise en place d'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.",
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee',
      nbLikes: 0,
    }),
    new Suggestion({
      id: 4,
      title: "Moderniser l'interface utilisateur",
      description:
        "Refonte complète de l'interface utilisateur pour une meilleure expérience utilisateur.",
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      nbLikes: 0,
    }),
  ];

  constructor(private router: Router) {}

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
      'status-accepted': s.status === 'acceptee',
      'status-refused': s.status === 'refusee',
      'status-pending': s.status === 'en_attente'
    };
  }
}

