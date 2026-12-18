import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-development-courses',
  styleUrl: './development-courses.css',
  templateUrl: './development-courses.html',
})
export class DevelopmentCourses {
  courses = [
  { id: 101, course: 'Angular Fundamentals', category: 'Development', duration: '40 hours', fee: '₹5,000', details: 'View Details' },
  { id: 103, course: 'Python Programming', category: 'Development', duration: '30 hours', fee: '₹3,500', details: 'View Details' }
  ];
}
