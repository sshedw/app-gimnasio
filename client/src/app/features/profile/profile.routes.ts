import { Routes } from '@angular/router';
import { Profile } from './pages/profile/profile';
import { Edit } from './pages/edit/edit';

export const profileRoutes: Routes = [
    {
        path: '', 
        component: Profile
    },
    {
        path: 'edit', 
        component: Edit
    }
];