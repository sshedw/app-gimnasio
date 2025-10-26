import { inject } from '@angular/core';
import { CanMatchFn, Router, UrlSegment } from '@angular/router';
import { AuthService } from '../services/auth.services';

export const authGuard: CanMatchFn = () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if(!authService.isAuthenticated()) {
        return router.createUrlTree(['/auth', 'login'])
    }

    return true;
}