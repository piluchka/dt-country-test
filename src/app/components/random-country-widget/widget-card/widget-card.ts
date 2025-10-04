import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { CountryService } from '../../../services';
import { catchError, forkJoin, of } from 'rxjs';
import { CountryHolidayInfo, CountryInfo } from '../../../models';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-widget-card',
  imports: [DatePipe, RouterLink],
  templateUrl: './widget-card.html',
  styleUrl: './widget-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WidgetCard implements OnInit {
  constructor(private countryService: CountryService) {}

  @Input() countryCode: string = '';

  countryInfo: WritableSignal<CountryInfo | null> = signal(null);
  nextHolidayInfo: WritableSignal<CountryHolidayInfo | null> = signal(null);

  ngOnInit(): void {
    if (this.countryCode) {
      forkJoin({
        info: this.countryService
          .getCountryInfoByCode(this.countryCode)
          .pipe(catchError(() => of(null))),
        holiday: this.countryService
          .getCountryNextHolidayByCode(this.countryCode)
          .pipe(catchError(() => of(null))),
      }).subscribe(({ info, holiday }) => {
        if (info) this.countryInfo.set(info);
        if (holiday?.length) this.nextHolidayInfo.set(holiday[0]);
      });
    }
  }
}
