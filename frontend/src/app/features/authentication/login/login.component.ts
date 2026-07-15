import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  email = '';
  password = '';
  readonly loading = signal(false);
  readonly error = signal('');
  readonly showPassword = signal(false);

  readonly demoAccounts = [
    { role: 'Responsable RH', email: 'rh@steg.tn' },
    { role: 'Encadrant', email: 'encadrant@steg.tn' },
    { role: 'Stagiaire', email: 'stagiaire@steg.tn' },
    { role: 'Responsable unité', email: 'responsable@steg.tn' },
    { role: 'Administrateur', email: 'admin@steg.tn' },
  ];

  fillDemo(email: string): void {
    this.email = email;
    this.password = 'demo123';
  }

  onLogin(): void {
    if (!this.email || !this.password) {
      this.error.set('Veuillez remplir tous les champs.');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/app/tableau-de-bord']);
      },
      error: (err: Error) => {
        this.loading.set(false);
        this.error.set(err.message);
      },
    });
  }
}
