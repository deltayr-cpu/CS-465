import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCard } from '../trip-card/trip-card';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {

  trips: Trip[] = [];
  message: string = '';

  constructor(private tripData: TripData) {}

  private getTrips(): void {
    this.tripData.getTrips().subscribe({
      next: (value: Trip[]) => {
        this.trips = value;
        this.message = `Retrieved ${value.length} trips`;
        console.log(this.message);
      },
      error: (error: unknown) => {
        console.error('Error retrieving trips:', error);
        this.message = 'Unable to retrieve trips';
      }
    });
  }

  public onTripDeleted(tripCode: string): void {
    this.trips = this.trips.filter(
      trip => trip.code !== tripCode
    );

    this.message = `Retrieved ${this.trips.length} trips`;
  }

  ngOnInit(): void {
    this.getTrips();
  }
}