import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormControl, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ ReactiveFormsModule, JsonPipe ],
  selector: 'app-customer',
  styleUrl: './customer.css',
  templateUrl: './customer.html',
})
export class Customer {
  customerForm = new FormGroup({

    name: new FormControl('', Validators.required),
    phone: new FormControl('', Validators.required),
    addresses: new FormArray([
      new FormControl('', Validators.required)
    ])

  });

  get addresses() {
    return this.customerForm.controls.addresses;
  }

  addAddress() {
    if(this.addresses.length < 5) {
      this.addresses.push(
        new FormControl('', Validators.required)
      );
    }
  }

  removeAddress(index: number) {
    this.addresses.removeAt(index);
  }

  submitForm() {
    if (this.customerForm.valid) {
      console.log(this.customerForm.value);
    }
  }

  resetForm() {
    this.customerForm.reset();
  }

}
