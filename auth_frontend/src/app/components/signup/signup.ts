import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  signupData = { name: '', email: '', password: '' };
  successMessage = '';
  errorMessage = '';

  constructor(private authService: AuthService) { }

  onSignup(form: NgForm) {
    this.successMessage = '';
    this.errorMessage = '';

    const { name, email, password } = this.signupData;

    this.authService.signup(name, email, password).subscribe({
      next: () => {
        this.successMessage = 'Registration successful! Please login.';

        // this.signupData = {
        //   name: '',
        //   email: '',
        //   password: ''
        // };
        form.resetForm();
      },

      error: (err) => {
        this.errorMessage =
          err.error?.message || 'Signup failed. Please try again.';
      }
    });
  }


}
