import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DataService, Registration } from './data.service';

@Component({
  selector: 'register-new-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule
  ],
  template: `
    <mat-card class="register-card">
      <h2>{{ isEditMode ? 'עדכון נרשמת' : 'נרשמת חדשה' }}</h2>
      <form [formGroup]="form">
        <mat-form-field appearance="fill" class="full-width">
          <mat-label>שם פרטי</mat-label>
          <input matInput formControlName="firstName" required />
        </mat-form-field>

        <mat-form-field appearance="fill" class="full-width">
          <mat-label>שם משפחה</mat-label>
          <input matInput formControlName="lastName" required />
        </mat-form-field>

        <mat-form-field appearance="fill" class="full-width">
          <mat-label>טלפון</mat-label>
          <input matInput formControlName="phone" placeholder="05X-XXXXXXX" required />
          <mat-error *ngIf="form.controls['phone'].hasError('required')">טלפון הוא שדה חובה</mat-error>
          <mat-error *ngIf="form.controls['phone'].hasError('pattern')">יש להזין טלפון בפורמט 05X-XXXXXXX</mat-error>
        </mat-form-field>

        <mat-form-field appearance="fill" class="full-width">
          <mat-label>מספר זהות</mat-label>
          <input matInput formControlName="idNumber" required />
          <mat-error *ngIf="form.controls['idNumber'].hasError('required')">ת.ז. היא שדה חובה</mat-error>
          <mat-error *ngIf="form.controls['idNumber'].hasError('pattern')">יש להזין 9 ספרות בלבד</mat-error>
        </mat-form-field>

        <mat-form-field appearance="fill" class="full-width">
          <mat-label>שיעור</mat-label>
          <mat-select formControlName="lesson" required>
            <mat-option *ngFor="let lesson of lessons" [value]="lesson">{{ lesson }}</mat-option>
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="fill" class="full-width">
          <mat-label>מחיר</mat-label>
          <input matInput type="number" formControlName="price" readonly required />
        </mat-form-field>

        <div class="checkbox-group">
          <mat-checkbox formControlName="paid">שולם</mat-checkbox>
        </div>

        <mat-form-field appearance="fill" class="full-width">
          <mat-label>הערות</mat-label>
          <textarea matInput formControlName="notes" rows="3"></textarea>
        </mat-form-field>

        <div class="dialog-actions">
          <button mat-stroked-button type="button" (click)="cancel()">
            ביטול
          </button>
          <button mat-flat-button color="primary" type="button" [disabled]="!form.valid" (click)="save()">
            {{ isEditMode ? 'עדכן' : 'הוסף נרשמת' }}
          </button>
        </div>
      </form>
    </mat-card>
  `,
  styles: [
    `
      .register-card {
        padding: 1.5rem;
        width: min(500px, 100%);
        max-height: calc(100vh - 120px);
        overflow: auto;
        box-sizing: border-box;
      }

      .full-width {
        width: 100%;
        margin-bottom: 1rem;
      }

      .checkbox-group {
        margin-bottom: 1rem;
      }

      .dialog-actions {
        display: flex;
        justify-content: flex-end;
        gap: 1rem;
        margin-top: 1.5rem;
      }

      .dialog-actions button {
        min-width: 120px;
      }

      h2 {
        margin: 0 0 1.5rem 0;
        color: #1976d2;
      }
    `
  ]
})
export class RegisterNewDialog implements OnInit {
  form!: FormGroup;
  lessons: string[] = [];
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private data: DataService,
    private dialogRef: MatDialogRef<RegisterNewDialog>,
    @Inject(MAT_DIALOG_DATA) public initialData?: Partial<Registration>
  ) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^05\d\d{7}$/)]],
      idNumber: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
      lesson: ['', Validators.required],
      price: ['', Validators.required],
      paid: [false],
      notes: ['']
    });
  }

  ngOnInit(): void {
    this.lessons = Array.from(new Set(this.data.getClasses().map((clazz) => clazz.title)));

    if (this.initialData && this.initialData.id != null) {
      this.isEditMode = true;
      this.form.patchValue({
        firstName: this.initialData.firstName ?? '',
        lastName: this.initialData.lastName ?? '',
        phone: this.initialData.phone ?? '',
        idNumber: this.initialData.idNumber ?? '',
        lesson: this.initialData.lesson ?? '',
        price: this.initialData.price ?? 0,
        paid: this.initialData.paid ?? false,
        notes: this.initialData.notes ?? ''
      });
    }

    this.form.get('lesson')?.valueChanges.subscribe((lesson) => {
      const selectedClass = this.data.getClassByTitle(lesson);
      if (selectedClass) {
        this.form.get('price')?.setValue(selectedClass.price);
      }
    });
  }

  save(): void {
    if (this.form.valid) {
      const registrationPayload = this.form.getRawValue();
      if (this.isEditMode && this.initialData?.id != null) {
        const updatedRegistration = this.data.updateRegistration({
          id: this.initialData.id,
          ...registrationPayload
        });
        this.dialogRef.close({ registration: updatedRegistration, action: 'updated' });
      } else {
        const newRegistration = this.data.addRegistration(registrationPayload);
        this.dialogRef.close({ registration: newRegistration, action: 'added' });
      }
    }
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
