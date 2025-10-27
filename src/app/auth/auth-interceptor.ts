import { Injectable, inject } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError, switchMap, catchError } from 'rxjs';
import { AuthService } from './auth-service';

@Injectable({ providedIn: 'root' })
export class AuthInterceptor implements HttpInterceptor {
  private authService = inject(AuthService);


  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // On ignore les endpoints d'authentification
    if (this.isAuthEndpoint(req.url)) {
      return next.handle(req);
    }

    // Ajoute l'access-token seulement si présent
    const token = this.authService.getToken();
    const authReq = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

    return next.handle(authReq).pipe(
      catchError(err => {
        if (err instanceof HttpErrorResponse && err.status === 401) {
          const backendError = this.parseError(err);
          console.log('🔴 401 détecté');
          // 🧩 On ne fait un refresh QUE si l’erreur est "access_token_expired"
          if (backendError?.error === 'access_token_expired') {
            console.log('🔴 Access token expiré → tentative de refresh...');

            return this.authService.refreshToken().pipe(
              switchMap(tokens => {
                console.log('🟢 Refresh réussi', tokens);
                const newToken = tokens['access-token'];
                if (!newToken) {
                  console.error('⚠️ Aucun nouveau token reçu !');
                  return throwError(() => new Error('No new access token'));
                }
                localStorage.setItem('access-token', newToken);
                const retryReq = req.clone({ setHeaders: { Authorization: `Bearer ${newToken}` } });
                return next.handle(retryReq);
              }),
              catchError(refreshErr => {
                console.error('❌ Refresh token échoué', refreshErr);
                alert('Session expirée, veuillez vous reconnecter.');
                this.authService.logout();
                return throwError(() => refreshErr);
              })
            );
          }

          // 🧩 Si le refresh token est aussi expiré → logout direct
          if (backendError?.error === 'refresh_token_expired') {
            console.warn('⚠️ Refresh token expiré → déconnexion.');
            this.authService.logout();
          }
        }

        // 🧱 Autres erreurs 401 → on ne fait rien de spécial
        return throwError(() => err);
      })
    );
  }

  private parseError(err: HttpErrorResponse): any {
    try {
      if (err.error && typeof err.error === 'object') return err.error;
      if (err.error && typeof err.error === 'string') return JSON.parse(err.error);
    } catch (e) {
      console.warn('Impossible de parser l’erreur backend', e);
    }
    return null;
  }

  private isAuthEndpoint(url: string): boolean {
    return url.includes('/login') || url.includes('/refreshToken');
  }
}
