import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
isAuthenticated$: Observable<boolean>;
  constructor(private authService: AuthService , private router: Router){
    this.isAuthenticated$ = this.authService.authState$;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

}
