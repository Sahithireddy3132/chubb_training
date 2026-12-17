
import { Component, inject } from '@angular/core';
import { TaskService } from '../task';

@Component({
  selector: 'app-task-demo',
  standalone: true,
  imports: [],
  templateUrl: './task-demo.html',
  styleUrl: './task-demo.css'
})
export class TaskDemo {

  taskService = inject(TaskService);

  getUsers() {
    this.taskService.getUsers().subscribe({
      next: data => {
        console.log('Users:', data);
      },
      error: err => {
        console.error('Error fetching users:', err);
      }
    });
  }

  getUser(id: number) {
    this.taskService.getUser(id).subscribe({
      next: data => {
        console.log('User:', data);
      },
      error: err => {
        console.error('Error fetching user:', err);
      }
    });
  }

  addUser() {

    const user = {
      name: 'Rahul',
      email: 'rahul@example.com'
    };

    this.taskService.addUser(user).subscribe({
      next: data => {
        console.log('User added:', data);
      },
      error: err => {
        console.error('Error adding user:', err);
      }
    });

  }

}
