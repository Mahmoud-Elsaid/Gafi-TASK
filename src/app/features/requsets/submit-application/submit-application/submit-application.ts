import { Component } from '@angular/core';
import { StepItem } from '../model/step-item';

@Component({
  selector: 'app-submit-application',
  standalone: false,
  templateUrl: './submit-application.html',
  styleUrl: './submit-application.scss',
})
export class SubmitApplication {


  steps: StepItem[] = [
    {
      id: 1,
      title: 'Auditor',
      route: 'auditorDetails'
    },
    {
      id: 2,
      title: 'Legal Advisor',
      route: 'legal-advisor'
    }
  ];

  submit(){
    console.log("ssss")
  }

}
