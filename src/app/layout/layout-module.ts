import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { MainLayout } from './main-layout/main-layout';
import { AuthLayout } from './auth-layout/auth-layout';
import { AppRoutingModule } from "../app-routing.module";
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [
    Navbar,
    Footer,
    MainLayout,
    AuthLayout
  ],
  imports: [
    CommonModule,
    AppRoutingModule,
    RouterModule
]
})
export class LayoutModule { }
