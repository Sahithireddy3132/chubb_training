import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HighTickets } from './high-tickets';

describe('HighTickets', () => {
  let component: HighTickets;
  let fixture: ComponentFixture<HighTickets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HighTickets],
    }).compileComponents();

    fixture = TestBed.createComponent(HighTickets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
