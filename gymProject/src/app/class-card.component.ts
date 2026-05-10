import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { GymClass } from './data.service';
import { DataService } from './data.service';

@Component({
  selector: 'app-class-card',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
    <mat-card class="lesson-card" [class]="'lesson-card status-' + classStatus" dir="rtl">
      <div class="lesson-card__top">
        <h3>{{ classItem.title }}</h3>
        <p class="lesson-card__status">{{ statusLabel }}</p>
      </div>

      <div class="lesson-card__info">
        <p><strong>מורה:</strong> {{ classItem.instructor }}</p>
        <p><strong>מפגשים:</strong> {{ classItem.sessions }}</p>
        <p><strong>תאריך התחלה:</strong> {{ classItem.startDate | date : 'dd/MM/yyyy' }}</p>
        <p><strong>יום:</strong> {{ classItem.day }}</p>
        <p><strong>שעות:</strong> {{ classItem.startTime }} - {{ classItem.endTime }}</p>
        <p><strong>מחיר:</strong> ₪{{ classItem.price }}</p>
        <p><strong>נרשמות:</strong> {{ registrationCount }}</p>
        <div *ngIf="isFull" class="lesson-card__chart">
        </div>
        <p *ngIf="isFull" class="lesson-card__full-message">⚠️ קבוצה מלאה</p>
      </div>
    </mat-card>
  `,
  styles: [
    `
      .lesson-card {
        min-height: 200px;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        direction: rtl;
        text-align: right;
      }

      .lesson-card.status-completed {
        background-color: rgba(158, 158, 158, 0.2);
      }

      .lesson-card.status-in-progress {
        background-color: rgba(25, 118, 210, 0.1);
      }

      .lesson-card.status-not-started {
        background-color: #ffffff;
      }

      .lesson-card__top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 1rem;
        flex-direction: row-reverse;
      }

      .lesson-card__status {
        color: #0d47a1;
        font-weight: 600;
      }

      .lesson-card__info p {
        margin: 0.35rem 0;
        text-align: right;
      }

      .lesson-card__full-message {
        color: #d32f2f;
        font-weight: 600;
        margin-top: 0.5rem !important;
        padding: 0.5rem;
        background-color: rgba(211, 47, 47, 0.08);
        border-radius: 4px;
      }

      .lesson-card__chart {
        margin-top: 0.75rem;
        width: 100%;
        max-width: 260px;
      }

      .chart-track {
        width: 100%;
        height: 14px;
        background: #e0e0e0;
        border-radius: 999px;
        overflow: hidden;
        margin-top: 0.35rem;
      }

      .chart-bar {
        height: 100%;
        background: linear-gradient(90deg, #4caf50 0%, #81c784 100%);
        transition: width 0.3s ease;
      }

      .chart-label {
        font-size: 0.95rem;
        color: #424242;
      }

      .lesson-card__full-message {
        color: #d32f2f;
        font-weight: 600;
        margin-top: 0.5rem !important;
        padding: 0.5rem;
        background-color: rgba(211, 47, 47, 0.08);
        border-radius: 4px;
      }

      .lesson-card__chart {
        margin-top: 0.75rem;
      }

      .chart-track {
        width: 100%;
        height: 14px;
        background: #e0e0e0;
        border-radius: 999px;
        overflow: hidden;
        margin-top: 0.35rem;
      }

      .chart-bar {
        height: 100%;
        background: linear-gradient(90deg, #4caf50 0%, #81c784 100%);
        transition: width 0.3s ease;
      }

      .chart-label {
        margin: 0.35rem 0 0;
        font-size: 0.95rem;
        color: #424242;
      }
    `
  ]
})
export class ClassCardComponent implements OnInit {
  @Input() classItem!: GymClass;
  registrationCount: number = 0;
  isFull: boolean = false;

  constructor(private data: DataService) {}

  ngOnInit() {
    this.registrationCount = this.data.getRegistrationCountByLesson(this.classItem.title);
    this.isFull = this.registrationCount >= 10;
  }

  get registrationPercent(): number {
    return Math.min((this.registrationCount / 10) * 100, 100);
  }

  get isStarted(): boolean {
    return this.parseLocalDate(this.classItem.startDate) <= new Date();
  }

  get classStatus(): 'completed' | 'in-progress' | 'not-started' {
    const startDate = this.parseLocalDate(this.classItem.startDate);
    const now = new Date();

    if (now < startDate) {
      return 'not-started';
    }

    if (this.isClassNow(now)) {
      return 'in-progress';
    }

    if (this.isClassToday(now) && now < this.getClassStartTime(now)) {
      return 'not-started';
    }

    return 'completed';
  }

  get statusLabel(): string {
    switch (this.classStatus) {
      case 'completed':
        return 'השיעור כבר עבר';
      case 'in-progress':
        return 'השיעור מתקיים עכשיו';
      default:
        return 'השיעור עדיין לא התחיל';
    }
  }

  private isClassNow(now: Date): boolean {
    const classDayIndex = this.getHebrewDayIndex(this.classItem.day);
    if (classDayIndex !== now.getDay()) {
      return false;
    }

    const [startHour, startMinute] = this.classItem.startTime.split(':').map(Number);
    const [endHour, endMinute] = this.classItem.endTime.split(':').map(Number);

    const startTime = new Date(now);
    startTime.setHours(startHour, startMinute, 0, 0);
    const endTime = new Date(now);
    endTime.setHours(endHour, endMinute, 0, 0);

    return now >= startTime && now < endTime;
  }

  private isClassToday(now: Date): boolean {
    return this.getHebrewDayIndex(this.classItem.day) === now.getDay();
  }

  private getClassStartTime(now: Date): Date {
    const [startHour, startMinute] = this.classItem.startTime.split(':').map(Number);
    const startTime = new Date(now);
    startTime.setHours(startHour, startMinute, 0, 0);
    return startTime;
  }

  private getHebrewDayIndex(dayName: string): number {
    const map: Record<string, number> = {
      ראשון: 0,
      שני: 1,
      שלישי: 2,
      רביעי: 3,
      חמישי: 4,
      שישי: 5,
      'מוצאי שבת': 6,
      שבת: 6
    };
    return map[dayName.trim()] ?? -1;
  }

  private parseLocalDate(dateString: string): Date {
    const [year, month, day] = dateString.split('-').map(Number);
    return new Date(year, month - 1, day);
  }
}

