/*import { Component, inject } from '@angular/core';
import { Employee } from './employee';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  employeeService = inject(Employee); //new Employee(); // dependency injection

  employees = this.employeeService.getEmployees(); //Null Ref Exception

}
*/
// Employee employeeService -- Reference to the Employee class, but it is not initialized.
// Employee employeeService = new Employee(); You have tightly coupled -- This line is commented out, so the employeeService is not being instantiated, leading to a null reference exception when trying to call getEmployees() on it.

import { Component } from '@angular/core';
import { CalcComp } from './calc-comp/calc-comp';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CalcComp],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
