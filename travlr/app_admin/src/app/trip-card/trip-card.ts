import { RouterLink } from '@angular/router';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';
import { Authentication } from '../services/authentication';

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

  constructor(
    private tripData: TripData,
    private authentication: Authentication
  ) {}

  public isLoggedIn(): boolean {
    return this.authentication.isLoggedIn();
  }

  public deleteTrip(): void {

    if (!this.isLoggedIn()) {
      window.alert('You must log in to delete a trip.');
      return;
    }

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