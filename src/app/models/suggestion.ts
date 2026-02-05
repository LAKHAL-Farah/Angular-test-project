export class Suggestion {
  id!: number;
  title!: string;
  description!: string;
  category!: string;
  date!: Date;
  status!: string;
  nbLikes!: number;
  isFavorite: boolean = false; // track favorite
  liked: boolean = false; // whether the current user liked this

  constructor(init?: Partial<Suggestion>) {
    Object.assign(this, init);
  }

  // Increment likes
  // Toggle like by current user
  toggleLike() {
    if (this.liked) {
      // undo like
      this.nbLikes = Math.max(0, (this.nbLikes || 0) - 1);
      this.liked = false;
    } else {
      this.nbLikes = (this.nbLikes || 0) + 1;
      this.liked = true;
    }
  }

  // provide a readable alias for template compatibility
  get likes(): number {
    return this.nbLikes || 0;
  }

  // Toggle favorite status
  toggleFavorite() {
    this.isFavorite = !this.isFavorite;
  }

  // Check if actions are allowed
  canInteract(): boolean {
    return this.status !== 'refusee';
  }
}
