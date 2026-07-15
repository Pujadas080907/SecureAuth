import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginData = { email: '', password: '' };
  errorMessage: string = '';

  constructor(private authService: AuthService, private router: Router) { }

  onLogin(form: NgForm) {
    this.errorMessage = '';
    const { email, password } = this.loginData;
    this.authService.login(email, password).subscribe({
      next: (res) => {

        const token = res.token;
        localStorage.setItem('token', token);
        this.loginData = {
          email: '',
          password: ''
        };
        form.resetForm();
        this.errorMessage = '';
        this.authService.autoLogout();
        this.router.navigate(['/profile']);
        
      },
      error: (err) => {
        this.errorMessage =
          err.error?.message || 'Login failed. Please try again.';
      }
    });
  }

}
