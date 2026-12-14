import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  FormArray,
  Validators
} from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-employee-work',
  styleUrl: './employee-work.css',
  templateUrl: './employee-work.html',
})
export class EmployeeWork {
  employeeWorkForm = new FormGroup({
    employeeName: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    experiences: new FormArray([
      this.createExperience()
    ])
  });

   createExperience() {
    return new FormGroup({
      company: new FormControl('', Validators.required),
      designation: new FormControl('', Validators.required),
      yearsOfExperience: new FormControl(0, [
      Validators.required,
      Validators.min(0)
    ]),
    previousSalary: new FormControl(0, [
      Validators.required,
      Validators.min(1)
    ])
  });
  }

  get experiences() {
    return this.employeeWorkForm.controls.experiences;
  }

  addExperience() {
    this.experiences.push(this.createExperience());
  }

  removeExperience(index: number) {
    this.experiences.removeAt(index);
  }

  get totalCompanies() {
    return this.experiences.length;
  }

  get totalExperience() {
    let total = 0;
    for (let experience of this.experiences.controls) {
      let years = experience.controls.yearsOfExperience.value ?? 0;
      total += years;
  }
    return total;
  }

  submitEmployeeWork() {
  if (this.employeeWorkForm.valid && this.experiences.length > 0) {
    console.log(this.employeeWorkForm.value);
  }
}
}