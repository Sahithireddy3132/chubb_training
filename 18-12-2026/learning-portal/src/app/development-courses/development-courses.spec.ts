import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DevelopmentCourses } from './development-courses';

describe('DevelopmentCourses', () => {
  let component: DevelopmentCourses;
  let fixture: ComponentFixture<DevelopmentCourses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DevelopmentCourses],
    }).compileComponents();

    fixture = TestBed.createComponent(DevelopmentCourses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
