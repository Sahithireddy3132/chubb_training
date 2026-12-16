import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TimerRepeating } from './timer-repeating';

describe('TimerRepeating', () => {
  let component: TimerRepeating;
  let fixture: ComponentFixture<TimerRepeating>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimerRepeating],
    }).compileComponents();

    fixture = TestBed.createComponent(TimerRepeating);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
