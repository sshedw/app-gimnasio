import { Routes } from "@angular/router";

import { Routines } from "./pages/routines/routines";
import { Routine } from "./pages/routine/routine"
import { createRoutine } from "./pages/createRoutine/createRoutine";
import { ManageRoutine } from "./pages/manageRoutine/manageRoutine";

export const routinesRoutes: Routes = [
    {
        path: '', component: Routines
    },
    {
        path: 'me', component: Routine
    },
    {
        path: 'create', component: createRoutine
    },
    {
        path: 'manage', component: ManageRoutine
    }
];