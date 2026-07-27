import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registration',
  standalone: false,
  templateUrl: './registration.html',
  styleUrl: './registration.scss',
})
export class Registration {




  registerForm! :FormGroup
  constructor(private authService: AuthService ,     private router: Router) {
    this.initiateForm()
  }

  initiateForm(){
    this.registerForm = new FormGroup({
    name: new FormControl(null, [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(20)
    ]),
    email: new FormControl(null, [
      Validators.required,
      Validators.email
    ]),
    password: new FormControl(null, [
      Validators.required,
      Validators.pattern(/^[A-Z][a-zA-Z0-9]{5,10}$/)
    ]),
    rePassword: new FormControl(null, [
      Validators.required,
      Validators.pattern(/^[A-Z][a-zA-Z0-9]{5,10}$/)

    ]),
    phone: new FormControl(null, [
      Validators.required,
      Validators.pattern(/^01[0125][0-9]{8}$/)
    ]),
  });
  }

  submit() {
    if (this.registerForm.invalid) return;

    this.authService.signup(this.registerForm.value).subscribe({
      next: (res) => {
        console.log('User Registered:', res);
        this.router.navigate(['auth/login']);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

}

