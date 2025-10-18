import { Routes } from "@angular/router";

import { Routines } from "./pages/routines/routines";
import { Routine } from "./pages/routine/routine"

export const routinesRoutes: Routes = [
    {
        path: '', component: Routines
    },
    {
        path: 'gestion', component: Routine
    }
];