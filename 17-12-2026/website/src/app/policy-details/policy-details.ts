import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-policy-details',
  styleUrl: './policy-details.css',
  templateUrl: './policy-details.html',
})
export class PolicyDetails {

  route = inject(ActivatedRoute);

  policies = [
    {
      id: 1001,
      type: 'Health Insurance',
      description: 'Covers medical expenses for illnesses and injuries.',
      coverage: 'Up to $500,000 per year',
      premium: '$200 per month',
      terms: 'Policyholder must be under 65 years old.'
    },
    {
      id: 1002,
      type: 'Life Insurance',
      description: 'Provides financial protection for the policyholder\'s family.',
      coverage: 'Up to $1,000,000',
      premium: '$150 per month',
      terms: 'Policyholder must be under 60 years old.'
    },
    {
      id: 1003,
      type: 'Vehicle Insurance',
      description: 'Covers vehicle damages and accident liability.',
      coverage: 'Up to $100,000 per accident',
      premium: '$120 per month',
      terms: 'Policyholder must have a valid driver\'s license.'
    }
  ];

  id = Number(this.route.snapshot.paramMap.get('id'));

  policy = this.policies.find(p => p.id === this.id);
}