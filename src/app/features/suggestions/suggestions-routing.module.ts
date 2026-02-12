import { NgModule } from '@angular/core';
import { RouterModule, Routes, UrlMatcher, UrlSegment } from '@angular/router';
import { SuggestionsComponent } from './suggestions.component';
import { SuggestionsListComponent } from './suggestions-list/suggestions-list.component';
import { SuggestionDetailComponent } from './suggestion-detail/suggestion-detail.component';
import { SuggestionFormComponent } from './suggestion-form/suggestion-form.component';

const numericIdMatcher: UrlMatcher = (segments: UrlSegment[]) => {
  if (segments.length === 1 && /^\d+$/.test(segments[0].path)) {
    return {
      consumed: segments,
      posParams: { id: segments[0] }
    };
  }
  return null;
};

const routes: Routes = [
  {
    path: '',
    component: SuggestionsComponent,
    children: [
      { path: '', component: SuggestionsListComponent },
      { path: 'new', component: SuggestionFormComponent },
      { matcher: numericIdMatcher, component: SuggestionDetailComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SuggestionsRoutingModule { }
