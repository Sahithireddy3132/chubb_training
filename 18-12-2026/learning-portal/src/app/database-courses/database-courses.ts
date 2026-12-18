import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-database-courses',
  styleUrl: './database-courses.css',
  templateUrl: './database-courses.html',
})
export class DatabaseCourses {
  courses = [
     { id: 105, course: 'SQL Fundamentals', category: 'Database', duration: '20 hours', fee: '₹3,000', details: 'View Details' },
     { id: 106, course: 'MongoDB', category: 'Database', duration: '15 hours', fee: '₹2,500', details: 'View Details' }
  ];
}
