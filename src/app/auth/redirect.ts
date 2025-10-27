import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth-service';

@Component({
  selector: 'app-redirect',
  template: ''
})
export class Redirect {
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    if (this.authService.isLoggedIn()) {
      const roles = this.authService.getRoles();
      if (roles.includes('ADMIN')) {
        this.router.navigate(['/a-home']); // redirection admin
      } else if (roles.includes('USER')) {
        this.router.navigate(['/c-home']); // redirection utilisateur
      } else {
        this.router.navigate(['/login']); // fallback
      }
    } else {
      this.router.navigate(['/login']); // non connecté
    }
  }
}
