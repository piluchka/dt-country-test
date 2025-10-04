import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  catchError,
  forkJoin,
  of,
  Subject,
  switchMap,
  take,
  takeUntil,
  tap,
} from 'rxjs';
import { CountryService } from '../../services';
import { CountryHolidayInfo, CountryInfo } from '../../models';
import { DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-country',
  imports: [DatePipe, RouterLink, MatButtonModule],
  templateUrl: './country.html',
  styleUrl: './country.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Country implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private countryService: CountryService,
  ) {}

  private readonly CURRENT_YEAR = new Date().getFullYear();
  private readonly YEAR_FROM = 2020;
  private readonly YEAR_TO = 2030;
  private unsubscribe$ = new Subject<void>();
  private countryCode = '';

  countryInfo: WritableSignal<CountryInfo | null> = signal(null);
  holidaysInfo: WritableSignal<CountryHolidayInfo[] | null> = signal([]);
  isLoading: WritableSignal<boolean> = signal(false);
  selectedYear: number = this.CURRENT_YEAR;
  yearsList: number[] = [];

  ngOnInit(): void {
    this.setYearList(this.YEAR_FROM, this.YEAR_TO);

    this.route.params
      .pipe(
        takeUntil(this.unsubscribe$),
        tap(() => this.isLoading.set(true)),
        switchMap((params) => {
          this.countryCode = params['id'];

          if (!this.countryCode) return of(null);

          return forkJoin({
            holiday: this.countryService
              .getCountryHolidays(this.countryCode, this.CURRENT_YEAR)
              .pipe(catchError(() => of(null))),
            info: this.countryService
              .getCountryInfoByCode(this.countryCode)
              .pipe(catchError(() => of(null))),
          });
        }),
      )
      .subscribe((result) => {
        this.isLoading.set(false);
        if (result) {
          this.countryInfo.set(result.info ?? null);
          this.holidaysInfo.set(result.holiday ?? null);
        }
      });
  }

  updateHolidaysInfo(year: number): void {
    this.countryService
      .getCountryHolidays(this.countryCode, year)
      .pipe(
        take(1),
        catchError(() => of(null)),
        tap(() => this.setSelectedYear(year)),
      )
      .subscribe((holidays) => {
        if (holidays) {
          this.holidaysInfo.set(holidays);
        }
      });
  }

  private setYearList(from: number, to: number): void {
    const yearList = [];
    for (let i = from; i <= to; i++) {
      yearList.push(i);
    }
    this.yearsList = yearList;
  }

  private setSelectedYear(year: number): void {
    this.selectedYear = year;
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
}
