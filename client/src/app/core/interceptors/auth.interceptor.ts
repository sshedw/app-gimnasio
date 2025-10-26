import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.services';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Obtener token del localStorage
  const token = localStorage.getItem('token');

  // Clonar la request y añadir el header Authorization si hay token
  const authReq = token
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      })
    : req;

  // Enviar la request y manejar posibles errores
  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        console.warn('⚠️ Token inválido o expirado. Cerrando sesión...');

        // Limpiar token
        authService.logout();

        // Redirigir al login
        router.navigate(['/auth/login']);

        // (opcional) Mostrar mensaje de error global
        alert('Tu sesión ha expirado. Por favor, inicia sesión nuevamente.');
      }

      // Relanzar el error para que otros interceptores o servicios lo manejen
      return throwError(() => error);
    })
  );
};
