import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DatabaseCourses } from './database-courses';

describe('DatabaseCourses', () => {
  let component: DatabaseCourses;
  let fixture: ComponentFixture<DatabaseCourses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatabaseCourses],
    }).compileComponents();

    fixture = TestBed.createComponent(DatabaseCourses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
