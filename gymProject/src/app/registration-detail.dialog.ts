import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Registration } from './data.service';

@Component({
  selector: 'registration-detail-dialog',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  template: `
    <mat-card class="detail-card" dir="rtl">
      <h2>פרטי נרשמת</h2>
      <div class="detail-row"><strong>שם:</strong> {{ data.firstName }} {{ data.lastName }}</div>
      <div class="detail-row"><strong>טלפון:</strong> {{ data.phone }}</div>
      <div class="detail-row"><strong>מספר זהות:</strong> {{ data.idNumber }}</div>
      <div class="detail-row"><strong>שיעור:</strong> {{ data.lesson }}</div>
      <div class="detail-row"><strong>מחיר:</strong> ₪{{ data.price }}</div>
      <div class="detail-row"><strong>שולם:</strong> {{ data.paid ? 'כן' : 'לא' }}</div>
      <div class="detail-row" *ngIf="data.notes"><strong>הערות:</strong> {{ data.notes }}</div>
      <div class="dialog-actions">
        <button mat-flat-button color="primary" type="button" (click)="close()">סגור</button>
      </div>
    </mat-card>
  `,
  styles: [
    `
      .detail-card {
        padding: 1.5rem;
        width: min(460px, 100%);
      }

      .detail-row {
        margin: 0.75rem 0;
        color: #424242;
      }

      .dialog-actions {
        display: flex;
        justify-content: flex-end;
        margin-top: 1.5rem;
        gap: 0.75rem;
      }
    `
  ]
})
export class RegistrationDetailDialog {
  constructor(
    private dialogRef: MatDialogRef<RegistrationDetailDialog>,
    @Inject(MAT_DIALOG_DATA) public data: Registration
  ) {}

  close(): void {
    this.dialogRef.close();
  }
}
