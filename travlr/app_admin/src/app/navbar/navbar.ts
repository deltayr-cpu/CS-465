import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  constructor(
    private authentication: Authentication,
    private router: Router
  ) {}

  public isLoggedIn(): boolean {
    return this.authentication.isLoggedIn();
  }

  public getUsername(): string {
    return this.authentication.getCurrentUser()?.name || '';
  }

  public logout(): void {
    this.authentication.logout();
    this.router.navigateByUrl('/');
  }
}