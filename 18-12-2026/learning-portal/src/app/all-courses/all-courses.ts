import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-all-courses',
  styleUrl: './all-courses.css',
  templateUrl: './all-courses.html',
})
export class AllCourses {
  courses = [
    { id: 101, course: 'Angular Fundamentals', category: 'Development', duration: '40 hours', fee: '₹5,000' },
    { id: 102, course: 'Azure Fundamentals', category: 'Cloud', duration: '24 hours', fee: '₹4,000' },
    { id: 103, course: 'Python Programming', category: 'Development', duration: '30 hours', fee: '₹3,500' },
    { id: 104, course: 'AWS Fundamentals', category: 'Cloud', duration: '25 hours', fee: '₹4,500' },
    { id: 105, course: 'SQL Fundamentals', category: 'Database', duration: '20 hours', fee: '₹3,000' },
    { id: 106, course: 'MongoDB', category: 'Database', duration: '15 hours', fee: '₹2,500' }
  ];
}
