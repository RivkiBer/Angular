import { Routes } from '@angular/router';
import { LoginComponent } from './login.component';
import { ClassesListComponent } from './classes-list.component';
import { RegistrationsComponent } from './registrations.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'classes', component: ClassesListComponent },
  { path: 'registrations', component: RegistrationsComponent },
  { path: '**', redirectTo: 'login' }
];
