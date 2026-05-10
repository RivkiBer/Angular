import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, shareReplay } from 'rxjs/operators';

export type UserRole = 'teacher' | 'secretary';

export interface User {
  username: string;
  password: string;
  role: UserRole;
}

export interface GymClass {
  id: number;
  title: string;
  instructor: string;
  sessions: number;
  startDate: string;
  price: number;
  day: string;
  startTime: string;
  endTime: string;
}

export interface Registration {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  idNumber: string;
  lesson: string;
  price: number;
  paid: boolean;
  notes?: string;
}

@Injectable({ providedIn: 'root' })
export class DataService {
  private users$!: Observable<User[]>;

  constructor(private http: HttpClient) {
    this.users$ = this.http.get<User[]>('assets/users.json').pipe(
      catchError(() => of([])),
      shareReplay({ bufferSize: 1, refCount: false })
    );
  }

  private readonly classes: GymClass[] = [
    { id: 1, title: 'יוגה מתקדמת', instructor: 'רבקי כהן', sessions: 12, startDate: '2026-04-10', price: 220, day: 'ראשון', startTime: '17:00', endTime: '18:15' },
    { id: 2, title: 'פילאטיס', instructor: 'ברכה שוורצמן', sessions: 10, startDate: '2026-06-01', price: 280, day: 'שלישי', startTime: '18:30', endTime: '19:45' },
    { id: 3, title: 'אימוני חיזוק', instructor: 'תמר נחום', sessions: 14, startDate: '2026-05-20', price: 320, day: 'חמישי', startTime: '19:00', endTime: '20:15' },
    { id: 4, title: 'ריקוד אירובי', instructor: 'שני ישראלי', sessions: 8, startDate: '2026-02-15', price: 190, day: 'מוצאי שבת', startTime: '21:30', endTime: '22:45' },
    { id: 6, title: 'זומבה', instructor: 'שני ישראלי', sessions: 10, startDate: '2026-08-01', price: 200, day: 'רביעי', startTime: '20:00', endTime: '21:00' },
    { id: 7, title: 'יוגה למתחילים', instructor: 'ברכה שוורצמן', sessions: 12, startDate: '2026-09-10', price: 180, day: 'ראשון', startTime: '10:00', endTime: '11:15' },
    { id: 8, title: 'אימוני כושר כללי', instructor: 'רבקי כהן', sessions: 20, startDate: '2026-10-05', price: 350, day: 'שלישי', startTime: '19:30', endTime: '20:45' },
    { id: 9, title: 'פילאטיס מכשירים', instructor: 'נועה הורן', sessions: 10, startDate: '2026-05-05', price: 300, day: 'שלישי', startTime: '17:30', endTime: '18:15' },
    { id: 10, title: 'בר מכון', instructor: 'אפרת לוי', sessions: 14, startDate: '2026-08-20', price: 260, day: 'חמישי', startTime: '18:00', endTime: '19:15' },
    { id: 11, title: 'מדיטציה ותנועה', instructor: 'תמר נחום', sessions: 8, startDate: '2026-09-05', price: 210, day: 'שישי', startTime: '09:00', endTime: '10:15' }
  ];

  private readonly registrations: Registration[] = [
    // 20 דוגמאות ראשוניות של נרשמות עם פרטים מלאים אבל שיהיה הערות קצת יותר מגוונות
    { id: 1, firstName: 'אביבה', lastName: 'אור', phone: '052-1234567', idNumber: '123456789', lesson: 'יוגה מתקדמת', price: 220, paid: true },
    { id: 2, firstName: 'רינת', lastName: 'ביטון', phone: '052-7654321', idNumber: '987654321', lesson: 'פילאטיס', price: 280, paid: false, notes: 'זקוקה למכתב ביטוח' },
    { id: 3, firstName: 'דבורה', lastName: 'סופר', phone: '052-5551212', idNumber: '456123789', lesson: 'אימוני חיזוק', price: 320, paid: true, notes: 'עדיין לא אישר הורה' },
    { id: 4, firstName: 'עדינה', lastName: 'קורן', phone: '052-9998887', idNumber: '321654987', lesson: 'ריקוד אירובי', price: 190, paid: false, notes: 'מגיע בימי שישי' },
    { id: 5, firstName: 'חנה', lastName: 'אברהם', phone: '052-1112223', idNumber: '654987321', lesson: 'אימוני כושר כללי', price: 250, paid: true },
    { id: 6, firstName: 'רבקה', lastName: 'גולן', phone: '052-3334445', idNumber: '789456123', lesson: 'זומבה', price: 200, paid: false, notes: 'מעוניינת בשיעור ערב' },
    { id: 7, firstName: 'שושנה', lastName: 'עמר', phone: '052-7776665', idNumber: '159753486', lesson: 'יוגה למתחילים', price: 180, paid: true },
    { id: 8, firstName: 'מרים', lastName: 'ברק', phone: '052-8887776', idNumber: '357951456', lesson: 'אימוני כושר כללי', price: 350, paid: false, notes: 'זקוקה להנחה' },
    { id: 9, firstName: 'שרה', lastName: 'וייס', phone: '052-2223334', idNumber: '258456789', lesson: 'יוגה מתקדמת', price: 220, paid: true ,notes: 'מעוניינת בשיעור בוקר' },
    { id: 10, firstName: 'רחל', lastName: 'צביון', phone: '052-4445556', idNumber: '654321987', lesson: 'פילאטיס', price: 280, paid: false ,notes: 'זקוקה למכתב ביטוח' },
    { id: 11, firstName: 'אילנה', lastName: 'פרץ', phone: '052-6667778', idNumber: '321789654', lesson: 'אימוני חיזוק', price: 320, paid: true },
    { id: 12, firstName: 'דינה', lastName: 'רוזן', phone: '052-8889990', idNumber: '987321654', lesson: 'ריקוד אירובי', price: 190, paid: false ,notes: 'מגיע בימי שישי' },
    { id: 13, firstName: 'חיה', lastName: 'שמיר', phone: '052-1113334', idNumber: '456789123', lesson: 'ריקוד אירובי', price: 250, paid: true ,notes: 'מעוניינת בשיעור בוקר' },
    { id: 14, firstName: 'רינה', lastName: 'לוין', phone: '052-3335556', idNumber: '789123456', lesson: 'זומבה', price: 200, paid: false ,notes: 'מעוניינת בשיעור ערב' },
    { id: 15, firstName: 'שולה', lastName: 'כהנא', phone: '052-7778889', idNumber: '159753486', lesson: 'יוגה למתחילים', price: 180, paid: true },
    { id: 16, firstName: 'מרגלית', lastName: 'ברקוביץ', phone: '052-8889991', idNumber: '357951456', lesson: 'אימוני כושר כללי', price: 350, paid: false ,notes: 'זקוקה להנחה' },
    { id: 17, firstName: 'אורנה', lastName: 'פינק', phone: '052-5556667', idNumber: '123789456', lesson: 'יוגה מתקדמת', price: 220, paid: true  },
    { id: 18, firstName: 'רונית', lastName: 'דגן', phone: '052-7779990', idNumber: '789456123', lesson: 'פילאטיס', price: 280, paid: false ,notes: 'זקוקה למכתב ביטוח' },
    { id: 19, firstName: 'דפנה', lastName: 'ששון', phone: '052-2224445', idNumber: '456123789', lesson: 'אימוני חיזוק', price: 320, paid: true ,notes: 'עדיין לא אישר הורה' },
    { id: 20, firstName: 'חני', lastName: 'גרין', phone: '052-4445557', idNumber: '321654987', lesson: 'ריקוד אירובי', price: 190, paid: false ,notes: 'מגיע בימי שישי' },
    { id: 21, firstName: 'אורית', lastName: 'לוי', phone: '052-2226668', idNumber: '111222333', lesson: 'יוגה מתקדמת', price: 220, paid: false, notes: 'מבקשת שיעור בוקר' },
    { id: 22, firstName: 'יעל', lastName: 'אליהו', phone: '052-3337779', idNumber: '444555667', lesson: 'פילאטיס', price: 280, paid: true },
    { id: 23, firstName: 'זהבה', lastName: 'כרמי', phone: '052-5558880', idNumber: '777888990', lesson: 'אימוני חיזוק', price: 320, paid: false, notes: 'מעוניינת בחתך תשלום' },
    { id: 24, firstName: 'נחמה', lastName: 'מרום', phone: '052-6669991', idNumber: '123123123', lesson: 'ריקוד אירובי', price: 190, paid: true },
    { id: 25, firstName: 'ליהי', lastName: 'פריד', phone: '052-7770002', idNumber: '321321321', lesson: 'זומבה', price: 200, paid: false, notes: 'דורשת שיעור ערב' },
    { id: 26, firstName: 'גלית', lastName: 'בן-דוד', phone: '052-8881113', idNumber: '456456456', lesson: 'יוגה למתחילים', price: 180, paid: true },
    { id: 27, firstName: 'פנינה', lastName: 'בר', phone: '052-9992224', idNumber: '654654654', lesson: 'אימוני כושר כללי', price: 350, paid: false, notes: 'מחכה לאישור שיתוף' },
    { id: 28, firstName: 'ענת', lastName: 'שוחט', phone: '052-1113335', idNumber: '987987987', lesson: 'יוגה מתקדמת', price: 220, paid: true },
    { id: 29, firstName: 'ליאת', lastName: 'סגל', phone: '052-2224446', idNumber: '159159159', lesson: 'פילאטיס', price: 280, paid: false, notes: 'זקוקה למכתב ביטוח' },
    { id: 30, firstName: 'הילה', lastName: 'כספי', phone: '052-3335557', idNumber: '357357357', lesson: 'אימוני חיזוק', price: 320, paid: true },
    { id: 31, firstName: 'אפרת', lastName: 'לוי', phone: '052-4446668', idNumber: '456456789', lesson: 'ריקוד אירובי', price: 190, paid: false, notes: 'מגיע בימי שישי' },
    { id: 32, firstName: 'דנה', lastName: 'ברק', phone: '052-5557779', idNumber: '789789123', lesson: 'פילאטיס', price: 220, paid: true },
    { id: 33, firstName: 'רונית', lastName: 'דגן', phone: '052-7779990', idNumber: '789456123', lesson: 'פילאטיס', price: 280, paid: false, notes: 'זקוקה למכתב ביטוח' },
    { id: 34, firstName: 'דפנה', lastName: 'ששון', phone: '052-2224445', idNumber: '456123789', lesson: 'פילאטיס', price: 320, paid: true, notes: 'עדיין לא אישר הורה' },
    { id: 35, firstName: 'חני', lastName: 'גרין', phone: '052-4445557', idNumber: '321654987', lesson: 'פילאטיס', price: 190, paid: false, notes: 'מגיע בימי שישי' },
    { id: 36, firstName: 'אורית', lastName: 'לוי', phone: '052-2226668', idNumber: '111222333', lesson: 'פילאטיס', price: 220, paid: false, notes: 'מבקשת שיעור בוקר' },
    { id: 37, firstName: 'יעל', lastName: 'אליהו', phone: '052-3337779', idNumber: '444555667', lesson: 'פילאטיס', price: 280, paid: true },
    { id: 38, firstName: 'זהבה', lastName: 'כרמי', phone: '052-5558880', idNumber: '777888990', lesson: 'פילאטיס', price: 320, paid: false, notes: 'מעוניינת בחתך תשלום' },
    { id: 39, firstName: 'נחמה', lastName: 'מרום', phone: '052-6669991', idNumber: '123123123', lesson: 'פילאטיס', price: 190, paid: true },
    { id: 40, firstName: 'ליהי', lastName: 'פריד', phone: '052-7770002', idNumber: '321321321', lesson: 'פילאטיס', price: 200, paid: false, notes: 'דורשת שיעור ערב' }

  ];

  authenticate(username: string, password: string): Observable<User | null> {
    return this.users$.pipe(
      map((users) => users.find((user) => user.username === username && user.password === password) ?? null)
    );
  }

  getClasses(): GymClass[] {
    return [...this.classes];
  }

  getRegistrations(): Registration[] {
    return [...this.registrations];
  }

  getRegistrationById(id: number): Registration | undefined {
    return this.registrations.find((item) => item.id === id);
  }

  getClassByTitle(title: string): GymClass | undefined {
    return this.classes.find((item) => item.title === title);
  }

  updateRegistration(updatedRegistration: Registration): Registration {
    const index = this.registrations.findIndex((item) => item.id === updatedRegistration.id);
    if (index === -1) {
      throw new Error('Registration not found');
    }
    this.registrations[index] = { ...updatedRegistration };
    return this.registrations[index];
  }

  deleteRegistration(id: number): void {
    const index = this.registrations.findIndex((item) => item.id === id);
    if (index !== -1) {
      this.registrations.splice(index, 1);
    }
  }

  getRegistrationCountByLesson(lesson: string): number {
    return this.registrations.filter((item) => item.lesson === lesson).length;
  }

  addRegistration(registration: Omit<Registration, 'id'>): Registration {
    const newId = Math.max(...this.registrations.map((r) => r.id), 0) + 1;
    const newRegistration: Registration = { ...registration, id: newId };
    this.registrations.push(newRegistration);
    return newRegistration;
  }
}
