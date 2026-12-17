import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-policies',
  styleUrl: './policies.css',
  templateUrl: './policies.html',
})
export class Policies {
  policies = [
    { id: 1001, type: 'Health Insurance' },
    { id: 1002, type: 'Life Insurance' },
    { id: 1003, type: 'Vehicle Insurance' }
  ];
}
