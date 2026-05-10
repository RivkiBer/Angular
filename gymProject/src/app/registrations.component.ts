import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AgGridModule } from 'ag-grid-angular';
import { DataService, Registration } from './data.service';
import { RegistrationDetailDialog } from './registration-detail.dialog';
import { RegisterNewDialog } from './register-new.dialog';

@Component({
  selector: 'registrations-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatToolbarModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDialogModule,
    MatSnackBarModule,
    AgGridModule,
  ],
  template: `
    <section class="page-shell" dir="rtl">
      <mat-toolbar color="primary" class="page-toolbar">
        <span>נרשמות לשיעורים</span>
        <span class="spacer"></span>
        <button mat-raised-button color="accent" type="button" (click)="openRegisterDialog()">
          + נרשמת חדשה
        </button>
      </mat-toolbar>

      <mat-card class="filter-card">
        <form [formGroup]="filterForm" class="filter-grid">
          <mat-form-field appearance="fill">
            <mat-label>חיפוש לפי שם</mat-label>
            <input matInput formControlName="search" placeholder="שם פרטי או משפחה" />
          </mat-form-field>

          <mat-form-field appearance="fill">
            <mat-label>שיעור</mat-label>
            <mat-select formControlName="lesson">
              <mat-option value="all">הכל</mat-option>
              <mat-option *ngFor="let lesson of lessons" [value]="lesson">{{ lesson }}</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field appearance="fill">
            <mat-label>סטטוס תשלום</mat-label>
            <mat-select formControlName="paid">
              <mat-option value="all">הכל</mat-option>
              <mat-option value="paid">שולם</mat-option>
              <mat-option value="unpaid">לא שולם</mat-option>
            </mat-select>
          </mat-form-field>

          <button mat-stroked-button color="primary" type="button" (click)="applyFilters()">
            עדכן סינון
          </button>
        </form>
      </mat-card>

      <div class="ag-theme-alpine grid-shell">
        <ag-grid-angular
          style="width: 100%; height: 520px; direction: rtl;"
          class="ag-theme-alpine"
          [rowData]="filteredRegistrations"
          [columnDefs]="columnDefs"
          [defaultColDef]="defaultColDef"
          [rowHeight]="50"
          [enableRtl]="true"
          (cellClicked)="onCellClicked($event)"
        ></ag-grid-angular>
      </div>
    </section>
  `,
  styles: [
    `
      .page-shell {
        padding: 1.5rem;
        direction: rtl;
        text-align: right;
      }

      .page-toolbar {
        margin-bottom: 1rem;
        border-radius: 8px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .spacer {
        flex: 1 1 auto;
      }

      .filter-card {
        margin-bottom: 1rem;
      }

      .filter-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 1rem;
        align-items: end;
        direction: rtl;
      }

      .grid-shell {
        width: 100%;
      }

      .details-button {
        min-width: 80px;
      }
    `
  ]
})
export class RegistrationsComponent {
  lessons: string[] = [];
  registrations: Registration[] = [];
  filteredRegistrations: Registration[] = [];

  columnDefs = [
    { headerName: 'שם', field: 'firstName', flex: 1 },
    { headerName: 'משפחה', field: 'lastName', flex: 1 },
    { headerName: 'טלפון', field: 'phone', flex: 1 },
    { headerName: 'ת.ז.', field: 'idNumber', flex: 1 },
    { headerName: 'שיעור', field: 'lesson', flex: 1 },
    { headerName: 'מחיר', field: 'price', flex: 1 },
    { headerName: 'שולם', field: 'paid', valueFormatter: (params: any) => (params.value ? 'כן' : 'לא'), flex: 1 },
    {
      headerName: 'עריכה',
      field: 'edit',
      cellRenderer: () => '<button class="details-button">ערוך</button>',
      flex: 1,
      sortable: false,
      filter: false
    },
    {
      headerName: 'מחיקה',
      field: 'delete',
      cellRenderer: () => '<button class="details-button">מחק</button>',
      flex: 1,
      sortable: false,
      filter: false
    },
    {
      headerName: 'פרטים',
      field: 'details',
      cellRenderer: () => '<button class="details-button">פרטים</button>',
      flex: 1,
      sortable: false,
      filter: false
    }
  ];

  defaultColDef = {
    resizable: true,
    sortable: true,
    filter: true,
    minWidth: 120
  };

  filterForm!: FormGroup;

  constructor(private fb: FormBuilder, private data: DataService, private dialog: MatDialog, private snackBar: MatSnackBar) {
    this.filterForm = this.fb.group({
      search: [''],
      lesson: ['all'],
      paid: ['all']
    });
    this.registrations = this.data.getRegistrations();
    this.filteredRegistrations = [...this.registrations];
    this.lessons = Array.from(new Set(this.registrations.map((item) => item.lesson)));
  }

  applyFilters(): void {
    const { search, lesson, paid } = this.filterForm.value;
    this.filteredRegistrations = this.registrations.filter((item) => {
      const nameMatch = [item.firstName, item.lastName].join(' ').includes(search ?? '');
      const lessonMatch = lesson === 'all' || item.lesson === lesson;
      const paidMatch =
        paid === 'all' || (paid === 'paid' ? item.paid === true : item.paid === false);
      return nameMatch && lessonMatch && paidMatch;
    });
  }

  onCellClicked(event: any): void {
    if (event.colDef?.field === 'details') {
      this.dialog.open(RegistrationDetailDialog, {
        data: event.data
      }).afterClosed().subscribe((result) => {
        if (result?.action === 'deleted') {
          this.deleteRegistration(result.id);
        }
      });
    }

    if (event.colDef?.field === 'edit') {
      this.openRegisterDialog(event.data);
    }

    if (event.colDef?.field === 'delete') {
      this.deleteRegistration(event.data.id);
    }
  }

  openRegisterDialog(initialData?: Partial<Registration>): void {
    this.dialog.open(RegisterNewDialog, {
      data: initialData
    }).afterClosed().subscribe((result) => {
      if (result?.registration) {
        this.registrations = this.data.getRegistrations();
        this.filteredRegistrations = [...this.registrations];
        this.applyFilters();
        const message = result.action === 'updated' ? 'הנרשמת עודכנה בהצלחה' : 'הנרשמת נוספה בהצלחה';
        this.snackBar.open(message, undefined, { duration: 2000 });
      }
    });
  }

  deleteRegistration(id: number): void {
    const confirmed = confirm('האם למחוק את הנרשמת?');
    if (!confirmed) {
      return;
    }
    this.data.deleteRegistration(id);
    this.registrations = this.data.getRegistrations();
    this.filteredRegistrations = [...this.registrations];
    this.applyFilters();
    this.snackBar.open('הנרשמת נמחקה בהצלחה', undefined, { duration: 2000 });
  }
}
