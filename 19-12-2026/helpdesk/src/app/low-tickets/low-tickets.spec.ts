import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LowTickets } from './low-tickets';

describe('LowTickets', () => {
  let component: LowTickets;
  let fixture: ComponentFixture<LowTickets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LowTickets],
    }).compileComponents();

    fixture = TestBed.createComponent(LowTickets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
