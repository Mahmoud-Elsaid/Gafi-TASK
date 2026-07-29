import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AuditorDetails } from './auditor-details/auditor-details';
import { LegalAdvisorDetails } from './legal-advisor-details/legal-advisor-details';
import { SubmitApplication } from './submit-application/submit-application';
import { saveChangesGuard } from '../../../core/guards/saveChanges.guard';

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
        canDeactivate:[saveChangesGuard],
        component: AuditorDetails,

      },
      {
        path: 'legal-advisor',
        canDeactivate:[saveChangesGuard],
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
