import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';
import { User } from '../models/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  public credentials = {
    email: '',
    password: ''
  };

  public formError = '';

  constructor(
    private authentication: Authentication,
    private router: Router
  ) {}

  public onLoginSubmit(): void {

    this.formError = '';

    if (!this.credentials.email ||
        !this.credentials.password) {

      this.formError = 'All fields are required.';
      return;
    }

    const user: User = {
      email: this.credentials.email,
      name: ''
    };

    this.authentication.login(
      user,
      this.credentials.password
    ).subscribe({

      next: () => {
        this.router.navigateByUrl('/');
      },

      error: (error) => {
        this.formError =
          error.status === 401
            ? 'Invalid email or password.'
            : 'Unable to log in. Please try again.';
      }

    });
  }
}