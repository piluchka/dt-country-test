import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RandomCountryWidget } from './random-country-widget';

describe('RandomCountryWidget', () => {
  let component: RandomCountryWidget;
  let fixture: ComponentFixture<RandomCountryWidget>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RandomCountryWidget]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RandomCountryWidget);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
