import { Component, inject, signal } from '@angular/core';
import { Employee, EmployeeService } from '../employee';

@Component({
    selector: 'app-employees',
    imports: [],
    templateUrl: './employees.html',
    styleUrl: './employees.css'
})
export class Employees {

    employeeService = inject(EmployeeService);

    employees = signal<Employee[]>([]);

    ngOnInit() {
        this.employeeService.getEmployees().subscribe({
            next: (data) => {
                this.employees.set(data);
            },
            error: (err) => {
                console.log(err);
            }
        });
    }
}