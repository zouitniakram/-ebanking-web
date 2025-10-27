import { Component, inject } from '@angular/core';
import {AuthService} from '../auth/auth-service';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-home-user',
  imports: [
    RouterLink
  ],
  templateUrl: './home-user.html',
  styleUrl: './home-user.css'
})
export class HomeUser {
  private authService = inject(AuthService);

  username: string | null;


  constructor() {
    this.username = this.authService.getName();
  }

    protected readonly name = name;
}
