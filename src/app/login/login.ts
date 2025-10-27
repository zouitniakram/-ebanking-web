import { Component, OnInit, inject } from '@angular/core';
import { AuthService } from '../auth/auth-service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { catchError, throwError } from 'rxjs';
import { CommonModule, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NgOptimizedImage
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);


  showPassword = false;
  loginFormGroup!: FormGroup;
  errorMessage = '';
  isLoading = false;

  ngOnInit(): void {
    // Création du form group
    this.loginFormGroup = this.fb.group({
      username: this.fb.control('', [Validators.required]),
      password: this.fb.control('', [Validators.required]),
      rememberMe: [false]
    });

    // Vérifier si un username a été sauvegardé
    const savedUsername = localStorage.getItem('savedUsername');
    if (savedUsername) {
      this.loginFormGroup.patchValue({
        username: savedUsername,
        rememberMe: true
      });
    }
  }

  get username() {
    return this.loginFormGroup.get('username');
  }

  get password() {
    return this.loginFormGroup.get('password');
  }



  handleLogin() {
    if (this.loginFormGroup.invalid) {
      this.markAllFieldsAsTouched();
      this.errorMessage = 'Veuillez remplir tous les champs.';
      return;
    }

    this.isLoading = true; // ← Démarrer le loading
    this.errorMessage = ''; // ← Reset les erreurs

    const { username, password, rememberMe } = this.loginFormGroup.value;

    // Gestion "remember me"
    if (rememberMe) {
      localStorage.setItem('savedUsername', username);
    } else {
      localStorage.removeItem('savedUsername');
    }

    this.authService.login(username, password)
      .pipe(
        catchError(err => {
          this.isLoading = false; // ← Arrêter le loading en cas d'erreur

          // Gestion d'erreur améliorée
          if (err.status === 401) {
            this.errorMessage = 'Nom d’utilisateur ou mot de passe incorrect.';
          } else if (err.status === 0) {
            this.errorMessage = 'Impossible de se connecter au serveur. Vérifiez votre connexion.';
          } else {
            this.errorMessage = 'Une erreur est survenue. Veuillez réessayer.';
          }

          return throwError(() => err);
        })
      )
      .subscribe({
        next: (response) => {
          this.isLoading = false; // ← Arrêter le loading en cas de succès

          // Vérifier si l'authentification a réussi
          if (this.authService.isLoggedIn()) {
            this.redirectBasedOnRole();
          } else {
            this.errorMessage = 'Échec de l\'authentification.';
          }
        },
        error: () => {
          this.isLoading = false; // ← S'assurer que le loading s'arrête même en cas d'erreur non catchée
        }
      });
  }

  private redirectBasedOnRole(): void {
    const roles = this.authService.getRoles();

    if (roles.includes('ADMIN')) {
      this.router.navigate(['/a-home']);
    } else if (roles.includes('USER')) {
      this.router.navigate(['/c-home']);
    } else {
      this.errorMessage = 'Aucun rôle valide trouvé.';
      this.authService.logout(); // ← Déconnecter si pas de rôle valide
    }
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.loginFormGroup.controls).forEach(key => {
      this.loginFormGroup.get(key)?.markAsTouched();
    });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  // Méthode pour effacer le message d'erreur
  clearErrorMessage(): void {
    this.errorMessage = '';
  }

  // Méthode pour gérer la touche Entrée
  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && this.loginFormGroup.valid) {
      this.handleLogin();
    }
  }
}
