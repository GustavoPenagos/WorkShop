import { Routes, RouterModule } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { NgModule } from '@angular/core';
import { Authentication } from './components/Auth/Auth';
import { Regiter } from './components/register/register';
import { ViewTable } from './components/dashboard/views/view-table/view-table';

export const routes: Routes = [
    {
        path: 'login',
        component: Authentication
    },
    {
        path: 'dashboard', 
        component: Dashboard
    },
    {
        path: 'Register',
        component: Regiter
    },
    {
        path: 'viewTable',
        component: ViewTable
    }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
