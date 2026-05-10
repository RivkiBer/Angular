import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { DataService } from './data.service';

@Component({
  selector: 'login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatCardModule],
  template: `
    <div class="login-shell">
      <mat-card class="login-card">
        <h2>כניסה למערכת הסטודיו</h2>

        <form [formGroup]="loginForm" (ngSubmit)="submit()">
          <mat-form-field appearance="fill" class="full-width">
            <mat-label>שם משתמש</mat-label>
            <input matInput formControlName="username" />
          </mat-form-field>

          <mat-form-field appearance="fill" class="full-width">
            <mat-label>סיסמה</mat-label>
            <input matInput type="password" formControlName="password" />
          </mat-form-field>

          <div class="error-message" *ngIf="loginError">{{ loginError }}</div>

          <button mat-flat-button color="primary" class="full-width" type="submit">
            כניסה
          </button>
        </form>
      </mat-card>
    </div>
  `,
  styles: [
    `
      .login-shell {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
      }

      .login-card {
        width: min(420px, 100%);
        padding: 1.5rem;
      }

      .full-width {
        width: 100%;
        margin-top: 1rem;
      }

      h2 {
        margin: 0 0 1rem;
        text-align: center;
      }

      .error-message {
        color: #d32f2f;
        margin: 0.75rem 0;
      }
    `
  ]
})
export class LoginComponent {
  loginError = '';
  loginForm!: FormGroup;

  constructor(private fb: FormBuilder, private data: DataService, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  submit(): void {
    if (this.loginForm.invalid) {
      this.loginError = 'נא להזין שם משתמש וסיסמה';
      return;
    }

    const { username, password } = this.loginForm.value;
    this.data.authenticate(username || '', password || '').subscribe(user => {
      if (!user) {
        this.loginError = 'שם או סיסמא שגויים';
        return;
      }

      this.loginError = '';

      if (user.role === 'teacher') {
        this.router.navigate(['/classes']);
      } else {
        this.router.navigate(['/registrations']);
      }
    });
  }
}
