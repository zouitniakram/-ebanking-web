import { Component, OnInit, inject } from '@angular/core';
import {AuthService} from '../../auth/auth-service';

@Component({
  selector: 'app-header',
  imports: [

  ],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {
  protected authService = inject(AuthService);


  username: string | null = null;
  name: string | null = null;

  ngOnInit() {
    this.username = this.authService.getUsername();
    this.name = this.authService.getName();
  }

  logout() {
    this.authService.logout();
  }
}
