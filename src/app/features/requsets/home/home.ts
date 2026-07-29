import { Component, inject } from '@angular/core';
import { HomeService } from '../submit-application/services/home.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {


  homeService = inject(HomeService);
  router = inject(Router);

  createApplication() {
    this.homeService.createRequest().subscribe({
      next: (res) => {

        const requestId = res?.data?.id;

        if (!requestId) {
          console.error('No requestId returned');
          return;
        }

        sessionStorage.setItem(
          'requestId',
          requestId.toString()
        );

        this.router.navigate(['/requests/submit']);
      },
      error: (err) => {
        console.error(err);
      }
    });
}

}
