import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { DataService, GymClass } from './data.service';
import { ClassCardComponent } from './class-card.component';

@Component({
  selector: 'classes-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatToolbarModule, ClassCardComponent],
  template: `
    <section class="page-shell">
      <mat-toolbar color="primary" class="page-toolbar">
        <span>רשימת שיעורים</span>
      </mat-toolbar>

      <div class="page-intro">
        <p>המערכת מציגה את כל השיעורים בסטודיו. שיעורים שכבר התחילו מודגשים ברקע.</p>
      </div>

      <div class="lessons-gallery">
        <app-class-card *ngFor="let item of classes" [classItem]="item"></app-class-card>
      </div>
    </section>
  `,
  styles: [
    `
      .page-shell {
        padding: 1.5rem;
      }

      .page-toolbar {
        margin-bottom: 1rem;
        border-radius: 8px;
      }

      .page-intro {
        margin-bottom: 1rem;
        color: #424242;
      }

      .lessons-gallery {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 1rem;
      }
    `
  ]
})
export class ClassesListComponent {
  classes: GymClass[] = [];

  constructor(private data: DataService) {
    this.classes = this.data.getClasses();
  }
}
