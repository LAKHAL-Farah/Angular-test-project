import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SuggestionsService } from '../suggestions.service';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrls: ['./suggestion-form.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class SuggestionFormComponent {
  categories: string[] = [
    'Infrastructure et batiments',
    'Technologie et services numeriques',
    'Restauration et cafeteria',
    'Hygiene et environnement',
    'Transport et mobilite',
    'Activites et evenements',
    'Securite',
    'Communication interne',
    'Accessibilite',
    'Autre'
  ];

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private suggestionsService: SuggestionsService
  ) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5), Validators.pattern(/^[A-Z][a-zA-Z]*$/)]],
      description: ['', [Validators.required, Validators.minLength(30)]],
      category: ['', [Validators.required]],
      date: [this.toDateInputValue(new Date()), [Validators.required]],
      status: [{ value: 'en_attente', disabled: true }]
    });
  }

  private toDateInputValue(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  get title() {
    return this.form.get('title');
  }

  get description() {
    return this.form.get('description');
  }

  get category() {
    return this.form.get('category');
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const suggestion = new Suggestion({
      id: this.suggestionsService.getNextId(),
      title: raw.title || '',
      description: raw.description || '',
      category: raw.category || '',
      date: raw.date ? new Date(raw.date) : new Date(),
      status: 'en_attente',
      nbLikes: 0,
    });

    this.suggestionsService.addSuggestion(suggestion);
    this.router.navigate(['/suggestions']);
  }
}
