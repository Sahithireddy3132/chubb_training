
import { Component } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-account',
  styleUrl: './account.css',
  templateUrl: './account.html',
})
export class Account {

  registrationForm = new FormGroup({

  username: new FormControl('', [
    Validators.required,
    this.noSpaces
  ]),

  password: new FormControl('', [
    Validators.required,
    Validators.minLength(6)
  ]),

  confirmPassword: new FormControl('', [
    Validators.required
  ]),
  mobile: new FormControl('', [
    Validators.required,
    this.fixLength,
    this.noZero
  ])}, 
  {
    validators: this.passwordMatch
  }
  
  );

  noSpaces(control: AbstractControl): ValidationErrors | null {

    if (control.value?.includes(' ')) { // null.includes(' ') will throw an error if control.value is null or undefined, so we use optional chaining (?.) to safely check for spaces
      return { spacesNotAllowed: true };
    }

    return null;
  }


  passwordMatch(control: AbstractControl): ValidationErrors | null {

    let password = control.get('password')?.value;

    let confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }

  fixLength(control: AbstractControl): ValidationErrors | null {

    if(!control.value){
      return null;
    }
    if (control.value?.length !== 10) {
      return { invalidLength: true };
    }

    return null;
  }
  
  noZero(control: AbstractControl): ValidationErrors | null {

    if (control.value?.startsWith('0')) {
      return { startsWithZero: true };
    }

    return null;
  }

  register() {
    if (this.registrationForm.valid) {
      console.log('Registration Successful');
    }
  }

}         