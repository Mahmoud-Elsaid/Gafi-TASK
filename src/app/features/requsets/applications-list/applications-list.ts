import { Component, inject } from '@angular/core';
import { ApplicationListService } from './Services/application-list.service';

@Component({
  selector: 'app-applications-list',
  standalone: false,
  templateUrl: './applications-list.html',
  styleUrl: './applications-list.scss',
})
export class ApplicationsList {

  ApplicationListService = inject(ApplicationListService)

}
