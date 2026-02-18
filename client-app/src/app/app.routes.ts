import { Routes } from '@angular/router';

export const routes: Routes = [
    {path:'list-task',loadComponent: () => import('./component/list-task/list-task').then(m => m.ListTask)},
    {path:'add-task',loadComponent: () => import('./component/add-task/add-task').then(m => m.AddTask)},
    {path:'', redirectTo: 'list-task', pathMatch: 'full'},
];
