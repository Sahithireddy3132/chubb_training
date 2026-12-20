import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MediumTickets } from './medium-tickets';

describe('MediumTickets', () => {
  let component: MediumTickets;
  let fixture: ComponentFixture<MediumTickets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediumTickets],
    }).compileComponents();

    fixture = TestBed.createComponent(MediumTickets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
