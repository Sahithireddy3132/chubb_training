import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CloudCourses } from './cloud-courses';

describe('CloudCourses', () => {
  let component: CloudCourses;
  let fixture: ComponentFixture<CloudCourses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CloudCourses],
    }).compileComponents();

    fixture = TestBed.createComponent(CloudCourses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
