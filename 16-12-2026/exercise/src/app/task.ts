
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  http = inject(HttpClient);

  apiUrl = 'https://jsonplaceholder.typicode.com/users';

    // get all users
  getUsers() {
    return this.http.get(this.apiUrl);
  }

  // get user by id
  getUser(id: number) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  addUser(user: any) {
    return this.http.post(this.apiUrl, user);
  }

}
