import { Component, inject } from '@angular/core';
import {RouterLink} from '@angular/router';
import {AuthService} from '../auth/auth-service';

@Component({
  selector: 'app-home-admin',
  imports: [
    RouterLink
  ],
  templateUrl: './home-admin.html',
  styleUrl: './home-admin.css'
})
export class HomeAdmin {
  private authService = inject(AuthService);

  username: string | null;

  constructor() {
    this.username = this.authService.getUsername();
  }

}
