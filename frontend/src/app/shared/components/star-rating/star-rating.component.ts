import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

@Component({
  selector: 'app-star-rating',
  templateUrl: './star-rating.component.html',
  styleUrls: ['./star-rating.component.css']
})
export class StarRatingComponent {

  @Input() rating: number = 0;

  @Input() readonly: boolean = false;

  @Input() showLabel: boolean = true;

  @Output() ratingChange =
    new EventEmitter<number>();

  stars: number[] = [1, 2, 3, 4, 5];

  hoverRating: number = 0;

  ratingLabels: string[] = [
    '',
    'Poor',
    'Fair',
    'Good',
    'Very Good',
    'Excellent'
  ];

  // Select star

  selectRating(value: number): void {

    if (this.readonly) {
      return;
    }

    this.rating = value;

    this.ratingChange.emit(value);

  }

  // Mouse hover

  onHover(value: number): void {

    if (!this.readonly) {

      this.hoverRating = value;

    }

  }

  // Remove hover effect

  onLeave(): void {

    this.hoverRating = 0;

  }

  // Get current rating label

  get ratingLabel(): string {

    return this.ratingLabels[
      this.hoverRating || this.rating
    ];

  }

}
