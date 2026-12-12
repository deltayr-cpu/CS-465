import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Navbar } from './navbar/navbar';
import { Authentication } from './services/authentication';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  title = 'Travlr Getaways Admin';

  constructor(
    private authentication: Authentication
  ) {}

  public isLoggedIn(): boolean {
    return this.authentication.isLoggedIn();
  }
}