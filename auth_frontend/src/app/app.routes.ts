import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Signup } from './components/signup/signup';
import { Profile } from './components/profile/profile';
import { authGuard } from './guards/auth-guard';
import { guestGuard } from './guards/guest-guard';

export const routes: Routes = [
    {path: '', redirectTo: 'login', pathMatch: 'full'},
    {path:'login', component: Login, canActivate: [guestGuard]},
    {path:'signup', component: Signup, canActivate: [guestGuard]},
    {path: 'profile', component: Profile, canActivate:[authGuard]},
    {path:'**', redirectTo:'login'}
];
