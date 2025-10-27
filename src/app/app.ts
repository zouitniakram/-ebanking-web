import { Component, signal, inject } from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';
import {NgIf} from '@angular/common';
import {Main} from './layout/main/main';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgIf, Main],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private router = inject(Router);

  protected readonly title = signal('digital-banking-web');

  isLoginPage(): boolean {
    return this.router.url === '/login';
  }
}
