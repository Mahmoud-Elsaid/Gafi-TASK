import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {


  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  loginForm = new FormGroup({
    username: new FormControl(null, [
      Validators.required,
    ]),

    password: new FormControl(null, [
      Validators.required,
    ])
  });


  showPassword:boolean = false;
  changePasswordFiledType(){
    this.showPassword = !this.showPassword;
  }


  submit() {
    console.log("in")
    if (this.loginForm.invalid) {
      console.log("false")
      this.loginForm.markAllAsTouched();
      return;
    }

    this.authService.login(this.loginForm.value).subscribe({

      next: (res: any) => {
        console.log('Login Success:', res);
        console.log('Login Success:', res.data.accessToken);

        this.authService.saveToken(res.data.accessToken);

        console.log("good")

        this.router.navigate(['/requests']);
      },

      error: (err) => {
        console.error('Login Error:', err);
      }
    });
  }
}
