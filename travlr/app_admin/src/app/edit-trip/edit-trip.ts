import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {

  editForm: FormGroup;
  submitted = false;
  loaded = false;
  message = '';
  tripCode = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private tripData: TripData
  ) {
    this.editForm = this.formBuilder.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.tripCode =
      this.route.snapshot.paramMap.get('tripCode') || '';

    this.tripData.getTrip(this.tripCode).subscribe({
      next: (trips: Trip[]) => {
        if (trips.length > 0) {
          const trip = trips[0];

          this.editForm.patchValue({
            code: trip.code,
            name: trip.name,
            length: trip.length,
            start: new Date(trip.start)
              .toISOString().split('T')[0],
            resort: trip.resort,
            perPerson: trip.perPerson,
            image: trip.image,
            description: trip.description
          });

          this.loaded = true;
        } else {
          this.message = 'Trip not found.';
        }
      },
      error: (error: unknown) => {
        console.error('Error retrieving trip:', error);
        this.message = 'Unable to retrieve trip.';
      }
    });
  }

  public onSubmit(): void {
    this.submitted = true;

    if (this.editForm.invalid || !this.loaded) {
      return;
    }

    this.tripData.updateTrip(
      this.tripCode,
      this.editForm.value
    ).subscribe({
      next: () => {
        console.log('Trip updated successfully');
        this.router.navigate(['/']);
      },
      error: (error: unknown) => {
        console.error('Error updating trip:', error);
        this.message = 'Unable to update trip.';
      }
    });
  }

  public cancel(): void {
    this.router.navigate(['/']);
  }
}