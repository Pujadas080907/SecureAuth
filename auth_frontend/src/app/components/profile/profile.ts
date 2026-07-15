import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  userData: any = null;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.http.get<any>(environment.apiUrl + '/profile').subscribe({
      next: (res: any) => {
        console.log(res);
        this.userData = res.user;
        this.errorMessage = '';
        this.cdr.detectChanges();
       },

      error: (err: any) => {
        console.error('Failed to fetch profile', err);
        this.errorMessage = 'Could not load profile data.';
        this.cdr.detectChanges();
      },
    });
  }

  onLogout() {
    this.authService.logout();
  }
}
