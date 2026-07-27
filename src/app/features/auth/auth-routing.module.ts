


import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {Registration} from "./registration/registration";
import {Login} from "./login/login";


const routes: Routes = [
  { path: '',redirectTo:"register" , pathMatch:"full" },
  { path: 'register', component: Registration },
  { path: 'login', component: Login },
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
