import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestion-detail',
  templateUrl: './suggestion-detail.component.html',
  styleUrl: './suggestion-detail.component.css',
  standalone: true,
  imports: [CommonModule]
})
export class SuggestionDetailComponent implements OnInit {
  suggestion: Suggestion | null = null;

  // Sample suggestions database (same as in SuggestionsList)
  private suggestions: Suggestion[] = [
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

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Get the id from the route parameters
    this.activatedRoute.params.subscribe((params) => {
      const id = params['id'];
      this.suggestion = this.suggestions.find(s => s.id == id) || null;
    });
  }

  // Go back to suggestions list
  goBack() {
    this.router.navigate(['/suggestions']);
  }

  // Map suggestion.status to a CSS class
  statusClass(s: Suggestion): { [klass: string]: boolean } {
    return {
      'status-accepted': s.status === 'acceptee',
      'status-refused': s.status === 'refusee',
      'status-pending': s.status === 'en_attente'
    };
  }

  onLike(s: Suggestion) {
    s.toggleLike();
  }

  onToggleFavorite(s: Suggestion) {
    s.toggleFavorite();
  }
}

