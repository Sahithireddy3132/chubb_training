
import { Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { MarksEditor } from './marks-editor/marks-editor';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MarksEditor, DecimalPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  studentName = 'Arjun Kumar';

  marks: number[] = [75, 80, 85];

  get totalMarks(): number {
    return this.marks.reduce((total, mark) => total + mark, 0);
  }

  get percentage(): number {
    return (this.totalMarks / 300) * 100;
  }

  get result(): string {
    return this.percentage >= 40 ? 'PASS' : 'FAIL';
  }

  updateMarks(updatedMarks: number[]) {
    this.marks = updatedMarks;
  }

}

