import { RouterLink } from '@angular/router';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard {

  @Input() trip!: Trip;
  @Output() tripDeleted = new EventEmitter<string>();

  constructor(private tripData: TripData) {}

  public deleteTrip(): void {

    const confirmed = window.confirm(
      `Are you sure you want to delete ${this.trip.name}?`
    );

    if (!confirmed) {
      return;
    }

    this.tripData.deleteTrip(this.trip.code).subscribe({
      next: () => {
        console.log('Trip deleted successfully');
        this.tripDeleted.emit(this.trip.code);
      },
      error: (error: unknown) => {
        console.error('Error deleting trip:', error);
        window.alert('Unable to delete trip.');
      }
    });
  }
}
