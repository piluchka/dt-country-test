import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { CountryBase } from '../../models';
import { BehaviorSubject, catchError, of, Subject, takeUntil, tap } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { CountryService } from '../../services';
import { RandomCountryWidget } from '../../components/random-country-widget/random-country-widget';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    MatAutocompleteModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    RandomCountryWidget,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home implements OnInit, OnDestroy {
  constructor(
    private countryService: CountryService,
    private router: Router,
  ) {}

  private unsubscribe$ = new Subject<void>();

  countryList: WritableSignal<CountryBase[]> = signal([]);
  filteredCountryList: WritableSignal<CountryBase[]> = signal([]);
  searchDataLoadedSubject = new BehaviorSubject<boolean>(true);
  countrySearchControl = new FormControl('');

  ngOnInit(): void {
    this.countryService
      .getAllCountries()
      .pipe(
        takeUntil(this.unsubscribe$),
        tap(() => this.searchDataLoadedSubject.next(false)),
        catchError(() => of(null)),
      )
      .subscribe((countries) => {
        if (countries) {
          this.searchDataLoadedSubject.next(true);
          this.countryList.set(countries);
          this.filteredCountryList.set(countries);
        }
      });

    this.onInputValueChange();
  }

  routeToCountry(country: CountryBase): void {
    this.router.navigate([country.countryCode]);
  }

  private onInputValueChange(): void {
    this.countrySearchControl.valueChanges
      .pipe(
        takeUntil(this.unsubscribe$),
        catchError(() => of(null)),
      )
      .subscribe((value) => {
        this.setFilteredCountryList(value);
      });
  }

  private setFilteredCountryList(searchValue: string | null): void {
    const list = this.countryList() || [];
    const filteredList = searchValue
      ? list.filter((country) =>
          country.name.toLowerCase().includes(searchValue.toLowerCase()),
        )
      : list;
    this.filteredCountryList.set(filteredList);
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
}
