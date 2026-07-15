import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { HttpClient } from "@angular/common/http";
import { environment } from "../environments/environment";
import { jwtDecode } from "jwt-decode";



@Injectable({
    providedIn: 'root'
})

export class AuthService {
    constructor(private http: HttpClient, private router: Router) { }

    signup(name: string, email: string, password: string) {
        const body = { name, email, password };
        return this.http.post(`${environment.apiUrl}/signup`, body);
    }

    login(email: string, password: string) {
        const body = { email, password };
        return this.http.post<{ token: string }>(`${environment.apiUrl}/login`, body);
    }

    logout() {
        localStorage.removeItem('token');
        this.router.navigate(['/login']);
    }

    getToken() {
        return localStorage.getItem('token');
    }
    isLoggedIn() {
        // return !!localStorage.getItem('token');
        const token = this.getToken();
        if (!token) {
            return false;
        }
        return !this.isTokenExpired();
    }
    isTokenExpired(): boolean {

        const token = this.getToken();
        if (!token) {
            return true;
        }
        try {
            const decoded: any = jwtDecode(token);
            const currentTime = Date.now() / 1000;
            return decoded.exp < currentTime;
        } catch {
            return true;
        }
    }
    autoLogout() {
        const token = this.getToken();
        if (!token) {
            return;
        }

        try {
            const decoded: any = jwtDecode(token);
            const expiryTime = decoded.exp * 1000;
            const timeout = expiryTime - Date.now();
            if (timeout <= 0) {
                this.logout();
                return;
            }
            setTimeout(() => {
                alert('Session expired. Please login again.');
                this.logout();
            }, timeout);

        }catch {
            this.logout();
        }

    }

}