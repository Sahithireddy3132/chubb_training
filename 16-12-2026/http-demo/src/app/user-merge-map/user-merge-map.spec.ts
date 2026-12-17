import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserMergeMap } from './user-merge-map';

describe('UserMergeMap', () => {
  let component: UserMergeMap;
  let fixture: ComponentFixture<UserMergeMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserMergeMap],
    }).compileComponents();

    fixture = TestBed.createComponent(UserMergeMap);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
