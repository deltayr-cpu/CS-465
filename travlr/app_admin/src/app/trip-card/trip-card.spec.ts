import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TripCard } from './trip-card';

describe('TripCard', () => {
  let component: TripCard;
  let fixture: ComponentFixture<TripCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripCard],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([])
]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TripCard);
component = fixture.componentInstance;

component.trip = {
  code: 'TEST001',
  name: 'Test Resort',
  length: '5 nights',
  start: '2026-12-30',
  resort: 'Test Resort',
  perPerson: '1299',
  image: 'reef1.jpg',
  description: 'Sample trip for unit testing.'
};

fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
