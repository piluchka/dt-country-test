import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { Observable } from 'rxjs';
import { CountryBase, CountryHolidayInfo, CountryInfo } from '../models';
import { RequestStringPaths } from '../enums';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  constructor(private http: HttpClient) {}

  getAllCountries(): Observable<CountryBase[]> {
    return this.http.get<CountryBase[]>(
      `${environment.apiBaseUrl}${RequestStringPaths.AVAILABLE_CONTRIES}`,
    );
  }

  getCountryInfoByCode(code: string): Observable<CountryInfo> {
    return this.http.get<CountryInfo>(
      `${environment.apiBaseUrl}${RequestStringPaths.COUNTRY_INFO}/${code}`,
    );
  }

  getCountryNextHolidayByCode(code: string): Observable<CountryHolidayInfo[]> {
    return this.http.get<CountryHolidayInfo[]>(
      `${environment.apiBaseUrl}${RequestStringPaths.NEXT_HOLIDAY_INFO}/${code}`,
    );
  }

  getCountryHolidays(
    code: string,
    year: number,
  ): Observable<CountryHolidayInfo[]> {
    return this.http.get<CountryHolidayInfo[]>(
      `${environment.apiBaseUrl}${RequestStringPaths.HOLIDAY_INFO}/${year}/${code}`,
    );
  }
}
