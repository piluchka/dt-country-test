import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { CountryBase } from '../../models';
import { WidgetCard } from './widget-card/widget-card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-random-country-widget',
  imports: [WidgetCard, CommonModule],
  templateUrl: './random-country-widget.html',
  styleUrl: './random-country-widget.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RandomCountryWidget implements OnChanges {
  @Input() countryList: CountryBase[] = [];

  readonly COUNTRY_CODES_AMOUNT = 3;
  countriesRandomCodes: string[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['countryList']) {
      this.countriesRandomCodes = this.getRandomCountriesCode(
        this.COUNTRY_CODES_AMOUNT,
        this.countryList,
      );
    }
  }

  private getRandomCountriesCode(
    amount: number,
    list: CountryBase[],
  ): string[] {
    const countriesRandomCodes: string[] = [];
    const usedIndexes = new Set<number>();

    while (
      countriesRandomCodes.length < amount &&
      usedIndexes.size < list.length
    ) {
      const randomIndex = Math.floor(Math.random() * list.length);
      if (!usedIndexes.has(randomIndex)) {
        usedIndexes.add(randomIndex);
        countriesRandomCodes.push(list[randomIndex].countryCode);
      }
    }

    return countriesRandomCodes;
  }
}
