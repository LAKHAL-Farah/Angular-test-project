# Workshop n°2: Angular Routing Implementation - Completed ✅

## Part 1: Simple Routing ✅

### 1. Components Created
- **HomeComponent** (`src/app/core/home/`) - Landing page with feature cards
- **NotfoundComponent** (`src/app/core/notfound/`) - 404 error page
- Both components have beautiful animations and responsive design

### 2. App Routing Configuration
**File:** `src/app/app-routing.module.ts`

Routes configured:
```typescript
const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },  // Default route
  { path: 'home', component: HomeComponent },
  { path: 'suggestions', loadChildren: () => import(...).then(m => m.SuggestionsModule) },  // Lazy loaded
  { path: 'users', loadChildren: () => import(...).then(m => m.UsersModule) },  // Lazy loaded
  { path: '**', component: NotfoundComponent }  // Wildcard route
];
```

### 3. Header Navigation
**File:** `src/app/core/header/header.component.html`

Configured RouterLink directives:
- `Home` - navigates to `/home` with `routerLink="/home"`
- `Suggestions` - navigates to `/suggestions` (lazy loaded route)
- `Leaderboard` - displays leaderboard view
- `Status` - displays status view

---

## Part 2: Lazy Loading ✅

### 1. Feature Modules Created

#### Suggestions Module
```
ng g module features/suggestions --route suggestions --module app.module
```
**Location:** `src/app/features/suggestions/`
- **SuggestionsComponent** - Root component with router-outlet
- **SuggestionsListComponent** - Displays all suggestions with search
- **SuggestionDetailComponent** - Shows detailed view of a single suggestion

#### Users Module
```
ng g module features/users --route users --module app.module
```
**Location:** `src/app/features/users/`

### 2. Suggestions Module Internal Routing
**File:** `src/app/features/suggestions/suggestions-routing.module.ts`

Routes configured:
```typescript
const routes: Routes = [
  {
    path: '',
    component: SuggestionsComponent,
    children: [
      { path: '', component: SuggestionsListComponent },      // /suggestions
      { path: ':id', component: SuggestionDetailComponent }   // /suggestions/:id
    ]
  }
];
```

### 3. Router Outlet Setup
**File:** `src/app/features/suggestions/suggestions.component.html`

Added `<router-outlet></router-outlet>` to load child routes

---

## Part 3: Parametrized Routes ✅

### 1. Details Button in Suggestions List
**File:** `src/app/features/suggestions/suggestions-list/suggestions-list.component.html`

Added "Détails" button that calls:
```typescript
viewDetails(id: number) {
  this.router.navigate(['/suggestions', id]);
}
```

### 2. Suggestion Details Component
**File:** `src/app/features/suggestions/suggestion-detail/suggestion-detail.component.ts`

Features:
- Retrieves ID using `ActivatedRoute.params`
- Finds suggestion from sample data by ID
- Displays all suggestion details
- "Back to list" button to return to suggestions list
- Full like and favorite functionality

#### Code snippet:
```typescript
ngOnInit(): void {
  this.activatedRoute.params.subscribe((params) => {
    const id = params['id'];
    this.suggestion = this.suggestions.find(s => s.id == id) || null;
  });
}

goBack() {
  this.router.navigate(['/suggestions']);
}
```

---

## Key Features Implemented

### Navigation Features
✅ Static routes (home, 404)
✅ Parametrized routes (`/suggestions/:id`)
✅ Lazy loading for feature modules
✅ RouterLink directives
✅ RouterOutlet outlets
✅ Route navigation with Router service
✅ ActivatedRoute service to access route params

### UI/UX Features
✅ Beautiful animations on all pages
✅ Real-time search in suggestions list
✅ Interactive leaderboard with 3 categories
✅ User status display
✅ Responsive design
✅ Dark theme with purple accents

### Modules & Components Structure
```
src/app/
├── core/
│   ├── home/                          [HomeComponent]
│   ├── notfound/                      [NotfoundComponent]
│   ├── header/                        [HeaderComponent - with navigation]
│   ├── footer/                        [FooterComponent]
│   ├── leaderboard/                   [LeaderboardComponent]
│   ├── user-status/                   [UserStatusComponent]
│   └── suggestions-list/              [Old component - can be removed]
├── features/
│   ├── suggestions/
│   │   ├── suggestions.module.ts      [Feature module]
│   │   ├── suggestions-routing.module.ts
│   │   ├── suggestions.component.ts
│   │   ├── suggestions-list/          [SuggestionsListComponent]
│   │   └── suggestion-detail/         [SuggestionDetailComponent]
│   └── users/
│       ├── users.module.ts            [Feature module]
│       └── users-routing.module.ts
├── app-routing.module.ts              [Main routing config]
└── app.module.ts                      [Main app module]
```

---

## Testing the Routes

1. **Home Page:** Navigate to `http://localhost:4200/` → redirects to `/home`
2. **Suggestions List:** Click "Suggestions" in header → `/suggestions`
3. **Suggestion Detail:** Click "Détails" button → `/suggestions/1` (or any ID)
4. **Back Button:** Click "Back to list" → returns to `/suggestions`
5. **404 Page:** Navigate to `/invalid-route` → shows 404 NotfoundComponent
6. **Lazy Loading:** Suggestions module loads only when accessed

---

## Notes
- Old `core/suggestions-list/` component can be kept or removed (moved to features)
- Module imports properly configured with FormsModule for search functionality
- All animations working smoothly
- Error handling for missing suggestions

✅ **Workshop Complete!**
