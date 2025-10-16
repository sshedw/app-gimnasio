import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'auth',
        loadChildren: () =>
            import('./features/auth/auth.routes').then(m => m.authRoutes)
    },
    {
        path: 'profile',
        loadChildren: () => 
            import('./features/profile/profile.routes').then(m => m.profileRoutes)
    },
    {
        path: 'routines',
        loadChildren: () => 
            import('./features/routines/routines.routes').then(m => m.routinesRoutes)
    },
    {
        path: 'progress',
        loadChildren: () =>
            import('./features/progress/progress.routes').then(m => m.progressRoutes)
    },
    {
        path: '', redirectTo: 'routines', pathMatch: "full",
    },{
        path: '**', redirectTo: 'routines'
    }

];
