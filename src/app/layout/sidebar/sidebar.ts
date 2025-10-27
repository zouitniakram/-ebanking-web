import { Component, OnInit, inject } from '@angular/core';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';
import {NgClass, NgOptimizedImage} from '@angular/common';
import {AuthService} from '../../auth/auth-service';

@Component({
  selector: 'app-sidebar',
  imports: [
    RouterLink,
    NgClass,
    RouterLinkActive,
    NgOptimizedImage
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar implements OnInit {
  private router = inject(Router);
  private auth = inject(AuthService);

  username: string | null = null;
  name: string | null = null;
  role: string | null = null;
  roles : string[]  | null = null;
  dashboardOpen = false;
  accountsOpen = false;


  ngOnInit(): void {
    this.username = this.auth.getUsername();
    this.name = this.auth.getName();
    this.roles = this.auth.getRoles();
    this.role = this.roles.length ? this.roles[0] : null; // prend le premier rôle si plusieurs
    const currentUrl = this.router.url;

    // Ouvrir le menu Customers si l'URL correspond
    this.dashboardOpen = currentUrl.startsWith('/customers') || currentUrl.startsWith('/new-customer');

    // Ouvrir le menu Accounts si l'URL correspond
    this.accountsOpen = currentUrl.startsWith('/search-accounts')
      || currentUrl.startsWith('/add-accounts')
      || currentUrl.startsWith('/my-accounts');
  }

}
