import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';

@Injectable({
  providedIn: 'root'
})
export class TripData {

  private apiUrl = 'http://localhost:3000/api/trips';
  private authUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  // Retrieve all trips
  public getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.apiUrl);
  }

  // Add a new trip
  public addTrip(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(this.apiUrl, trip);
  }

  // Retrieve an individual trip
  public getTrip(tripCode: string): Observable<Trip[]> {
    return this.http.get<Trip[]>(
      `${this.apiUrl}/${tripCode}`
    );
  }

  // Update an existing trip
  public updateTrip(
    tripCode: string,
    trip: Trip
  ): Observable<Trip> {
    return this.http.put<Trip>(
      `${this.apiUrl}/${tripCode}`,
      trip
    );
  }

  // Delete a trip
  public deleteTrip(
    tripCode: string
  ): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(
      `${this.apiUrl}/${tripCode}`
    );
  }

  // Authenticate an existing user
  public login(
    user: User,
    password: string
  ): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.authUrl}/login`,
      {
        email: user.email,
        password: password
      }
    );
  }

  // Register a new user
  public register(
    user: User,
    password: string
  ): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.authUrl}/register`,
      {
        name: user.name,
        email: user.email,
        password: password
      }
    );
  }
}