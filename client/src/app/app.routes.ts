import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'auth',
        loadChildren: () =>
            import('./features/auth/auth-module').then(m => m.AuthModule)
    },
    {
        path: 'profile',
        loadChildren: () => 
            import('./features/profile/profile-module').then(m => m.ProfileModule)
    },
    {
        path: 'routines',
        loadChildren: () => 
            import('./features/routines/routines-module').then(m => m.RoutinesModule)
    },
    {
        path: 'progress',
        loadChildren: () =>
            import('./features/progress/progress-module').then(m => m.ProgressModule)
    },
    {
        path: '', redirectTo: 'routines', pathMatch: "full",
    },{
        path: '**', redirectTo: 'routines'
    }

];
