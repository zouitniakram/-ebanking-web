import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, tap, throwError } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

const AUTH_API = 'http://localhost:8081';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);


  private roles: string[] = [];

  constructor() {
    // ✅ Initialisation des rôles si un token existe déjà (après reload)
    const token = localStorage.getItem('access-token');
    if (token) this.decodeRoles(token);
  }

  /**
   * 🔐 Connexion utilisateur
   */
  login(username: string, password: string): Observable<any> {
    const body = new HttpParams()
      .set('username', username)
      .set('password', password);

    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });

    return this.http.post<any>(`${AUTH_API}/login`, body.toString(), { headers }).pipe(
      tap(tokens => {
        // ✅ Stockage des tokens
        localStorage.setItem('access-token', tokens['access-token']);
        localStorage.setItem('refresh-token', tokens['refresh-token']);

        // ✅ Décodage des rôles
        this.decodeRoles(tokens['access-token']);
      })
    );
  }

  /**
   * 🔄 Rafraîchissement du token
   */
  refreshToken(): Observable<any> {
    const refreshToken = localStorage.getItem('refresh-token');
    console.log(refreshToken);// ✅ clé corrigée

    if (!refreshToken) {
      console.error('❌ Aucun refresh token trouvé');
      return throwError(() => new Error('No refresh token'));
    }

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${refreshToken}` // ✅ cohérent avec ton backend ARC test
    });

    return this.http.post<any>('http://localhost:8081/refreshToken', {}, { headers }).pipe(
      tap(tokens => {
        if (tokens['access-token']) {
          localStorage.setItem('access-token', tokens['access-token']);
        }
        if (tokens['refresh-token']) {
          localStorage.setItem('refresh-token', tokens['refresh-token']);
        }
        console.log('✅ Tokens mis à jour après refresh', tokens);
      })
    );
  }


  logout() {
    localStorage.removeItem('access-token');
    localStorage.removeItem('refresh-token');
    this.roles = [];

    // 🔁 Redirige vers la page de login
    window.location.href = '/login';
  }


  isTokenExpired(token: string): boolean {
    if (!token) return true;
    const decoded: any = jwtDecode(token);
    const now = Math.floor(Date.now() / 1000);
    return decoded.exp < now;
  }


  // isLoggedIn(): boolean {
  //   const token = this.getToken();
  //   return !!token && !this.isTokenExpired(token);
  // }
  isLoggedIn(): boolean {
    const token = this.getToken();
    return !!token ;
  }


  /**
   * 🔍 Récupère le token d’accès
   */
  getToken(): string | null {
    return localStorage.getItem('access-token');
  }

  /**
   * 👑 Vérifie si l’utilisateur possède un rôle
   */
  hasRole(role: string): boolean {
    return this.roles.includes(role);
  }

  getUsername(): string | null {
    const token = this.getToken();
    if (!token) return null;
    const decoded: any = jwtDecode(token);
    return decoded.sub;  // username dans "sub"
  }

  getName(): string | null {
    const token = this.getToken();
    if (!token) return null;
    const decoded: any = jwtDecode(token);
    return decoded.name;  // username dans "sub"
  }

  // getUserId(): number | null {
  //   const token = this.getToken();
  //   if (!token) return null;
  //   const decoded: any = jwtDecode(token);
  //   return decoded.userId;  // username dans "sub"
  // }

  /**
   * 📜 Récupère tous les rôles
   */
  getRoles(): string[] {
    return this.roles;
  }

  /**
   * 🧩 Décodage JWT pour extraire les rôles
   */
  private decodeRoles(token: string) {
    try {
      const decoded: any = jwtDecode(token);
      this.roles = decoded.roles || [];
    } catch (e) {
      console.error('Erreur de décodage du token', e);
      this.roles = [];
    }
  }
}
