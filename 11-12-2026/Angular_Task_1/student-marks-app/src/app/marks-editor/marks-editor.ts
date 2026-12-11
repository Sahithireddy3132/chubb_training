
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-marks-editor',
  standalone: true,
  imports: [],
  templateUrl: './marks-editor.html',
  styleUrl: './marks-editor.css'
})
export class MarksEditor {

  @Input() marks: number[] = [];

  @Output() marksChange = new EventEmitter<number[]>();

  subjects = ['Mathematics', 'Science', 'English'];

  changeMark(index: number, value: number) {

    const updatedMarks = [...this.marks];

    updatedMarks[index] += value;

    if (updatedMarks[index] < 0) {
      updatedMarks[index] = 0;
    }

    if (updatedMarks[index] > 100) {
      updatedMarks[index] = 100;
    }

    this.marksChange.emit(updatedMarks);
  }

  resetMarks() {
    this.marksChange.emit([0, 0, 0]);
  }
}

