import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApplicationsList } from './applications-list/applications-list';
import { RequestsRoutingModule } from './requests-routing.module';
import { Home } from './home/home';



@NgModule({
  declarations: [
    ApplicationsList,
    Home
  ],
  imports: [
    CommonModule,
    RouterModule,
    RequestsRoutingModule
  ]
})
export class RequsetsModule { }
