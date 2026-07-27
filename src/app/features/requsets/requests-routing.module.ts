


import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ApplicationsList } from './applications-list/applications-list';
import { Home } from './home/home';


const routes: Routes = [
  { path: '',redirectTo:"home" , pathMatch:"full" },
  { path: 'home', component: Home },
  { path: 'applications', component: ApplicationsList },
  { path: 'submit' ,
    loadChildren: () => import('./submit-application/submit-application-module')
    .then(m => m.SubmitApplicationModule) }

]

@NgModule({
  imports: [RouterModule.forChild(routes)],
exports: [RouterModule]
})
export class RequestsRoutingModule { }
