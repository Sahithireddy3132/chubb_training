import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskDemo } from './task-demo';

describe('TaskDemo', () => {
  let component: TaskDemo;
  let fixture: ComponentFixture<TaskDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
