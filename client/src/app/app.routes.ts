import { Routes } from '@angular/router';

// Importa todos tus componentes standalone
import { Login } from './features/auth/pages/login/login';
import { Register } from './features/auth/pages/register/register';
import { Profile } from './features/profile/pages/profile/profile';
import { Routines } from './features/routines/pages/routines/routines';
import { Progress } from './features/progress/pages/progress/progress';
import { Home } from './features/home/pages/home/home';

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
        loadChildren: () =>
            import('./features/auth/auth.routes').then(m=>m.authRoutes)     
    },

    //Profile
    {
        path: 'profile',
        loadChildren: () =>
            import('./features/profile/profile.routes').then(m=>m.profileRoutes)
    },

    //Routines
    {
        path: 'routines',
        loadChildren: () => 
            import('./features/routines/routines.routes').then(m=>m.routinesRoutes)
    },

    //Progress
    {
        path: 'progress',
        loadChildren: () => 
            import('./features/progress/progress.routes').then(m=> m.progressRoutes)
    },

    // Ruta comodín
    { path: '**', redirectTo: '' }
];
