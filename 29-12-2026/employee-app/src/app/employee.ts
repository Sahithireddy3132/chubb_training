import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

export interface Employee {
    id: number;
    name: string;
    department: string;
    salary: number;
}

@Injectable({
    providedIn: 'root'
})
export class EmployeeService {

    http = inject(HttpClient);

    url = 'http://localhost:5221/api/Employees';

    getEmployees() {
        return this.http.get<Employee[]>(this.url);
    }
}