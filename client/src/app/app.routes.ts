import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';


export const routes: Routes = [
    //Home routes
    {
        path: '',
        loadChildren: () =>
            import ('./features/home/home.routes').then(m=>m.homeRoutes)
    },

    //Auth routes
    {
        path: 'auth',
        canMatch: [guestGuard],
        loadChildren: () =>
            import('./features/auth/auth.routes').then(m=>m.authRoutes)     
    },

    //Profile
    {
        path: 'profile',
        canMatch: [authGuard],
        loadChildren: () =>
            import('./features/profile/profile.routes').then(m=>m.profileRoutes)
    },

    //Routines
    {
        path: 'routines',
        canMatch: [authGuard],
        loadChildren: () => 
            import('./features/routines/routines.routes').then(m=>m.routinesRoutes)
    },

    //Progress
    {
        path: 'progress',
        canMatch: [authGuard],
        loadChildren: () => 
            import('./features/progress/progress.routes').then(m=> m.progressRoutes)
    },
    //Analytics
    {
        path: 'analytics',
        canMatch: [authGuard],
        loadChildren: () => 
            import('./features/analytics/analytics.routes').then(m => m.routinesRoutes)
    },
    // Ruta comodín
    { path: '**', redirectTo: '' }
];
