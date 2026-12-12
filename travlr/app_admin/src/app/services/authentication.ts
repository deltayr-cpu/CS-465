import { Inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripData } from './trip-data';

@Injectable({
    providedIn: 'root'
})
export class Authentication {

    constructor(
        @Inject(BROWSER_STORAGE) private storage: Storage,
        private tripData: TripData
    ) {}

    // Retrieve stored JWT
    public getToken(): string {
        return this.storage.getItem('travlr-token') || '';
    }

    // Store JWT
    public saveToken(token: string): void {
        this.storage.setItem('travlr-token', token);
    }

    // Remove JWT during logout
    public logout(): void {
        this.storage.removeItem('travlr-token');
    }

    // Check authentication status
    public isLoggedIn(): boolean {
        const payload = this.getPayload();

        return payload !== null &&
            payload.exp > Date.now() / 1000;
    }

    // Retrieve authenticated user information
    public getCurrentUser(): User | null {
        const payload = this.getPayload();

        if (payload && this.isLoggedIn()) {
            return {
                name: payload.name,
                email: payload.email
            };
        }

        return null;
    }

    // Authenticate an existing user
    public login(
        user: User,
        password: string
    ): Observable<AuthResponse> {
        return this.tripData.login(user, password).pipe(
            tap(response => this.saveToken(response.token))
        );
    }

    // Register a new user
    public register(
        user: User,
        password: string
    ): Observable<AuthResponse> {
        return this.tripData.register(user, password).pipe(
            tap(response => this.saveToken(response.token))
        );
    }

    // Decode JWT payload
    private getPayload(): any {
        const token = this.getToken();

        if (!token) {
            return null;
        }

        try {
            const base64 = token.split('.')[1]
                .replace(/-/g, '+')
                .replace(/_/g, '/');

            const bytes = Uint8Array.from(
                atob(base64),
                character => character.charCodeAt(0)
            );

            return JSON.parse(
                new TextDecoder().decode(bytes)
            );

        } catch {
            return null;
        }
    }
}