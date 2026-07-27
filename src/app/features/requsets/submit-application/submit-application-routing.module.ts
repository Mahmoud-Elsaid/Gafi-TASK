import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AuditorDetails } from './auditor-details/auditor-details';
import { LegalAdvisorDetails } from './legal-advisor-details/legal-advisor-details';
import { SubmitApplication } from './submit-application/submit-application';

const routes: Routes = [
  {
    path: '',
    component: SubmitApplication,
    children: [
      {
        path: '',
        redirectTo: '/requests/submit/auditorDetails',
        pathMatch: 'full'
      },
      {
        path: 'auditorDetails',
        component: AuditorDetails
      },
      {
        path: 'legal-advisor',
        component: LegalAdvisorDetails
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SubmitApplicationRoutingModule {}
