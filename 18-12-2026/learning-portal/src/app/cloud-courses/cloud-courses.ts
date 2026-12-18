import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-cloud-courses',
  styleUrl: './cloud-courses.css',
  templateUrl: './cloud-courses.html',
})
export class CloudCourses {
  courses = [
     { id: 102, course: 'Azure Fundamentals', category: 'Cloud', duration: '24 hours', fee: '₹4,000', details: 'View Details' },
     { id: 104, course: 'AWS Fundamentals', category: 'Cloud', duration: '25 hours', fee: '₹4,500', details: 'View Details' }
  ];
}
