import { Component, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-tickets',
  imports: [RouterOutlet],
  templateUrl: './tickets.html'
})
export class Tickets {

  router = inject(Router);
  route = inject(ActivatedRoute);

  filterTickets(event: Event) {
    const priority = (event.target as HTMLSelectElement).value;

    this.router.navigate([priority], {
      relativeTo: this.route,
      queryParams: { priority: priority === 'all' ? null : priority }
    });
  }
}