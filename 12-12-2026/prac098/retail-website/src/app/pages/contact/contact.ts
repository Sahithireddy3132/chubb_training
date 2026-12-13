import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  contact = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  submitted = false;

  submitForm() {

    if (this.contact.name && this.contact.email &&
        this.contact.subject && this.contact.message) {

      this.submitted = true;

      console.log('Contact Details:', this.contact);

    }

  }

}