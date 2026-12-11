import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MarksEditor } from './marks-editor';

describe('MarksEditor', () => {
  let component: MarksEditor;
  let fixture: ComponentFixture<MarksEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarksEditor],
    }).compileComponents();

    fixture = TestBed.createComponent(MarksEditor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
