import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { TicketService } from '../ticket-service';
import { Auth } from '../auth';

@Component({
  imports: [RouterLink],
  selector: 'app-view-tickets',
  styleUrl: './view-tickets.css',
  templateUrl: './view-tickets.html',
})
export class ViewTickets {
  auth = inject(Auth);
  router = inject(Router);
  route = inject(ActivatedRoute);
  ticketService = inject(TicketService);
  id = Number(this.route.snapshot.paramMap.get('id'));
  ticket = this.ticketService.getTicket(this.id);

  from = this.route.snapshot.queryParamMap.get('from') ?? 'all';

  resolveTicket() {
    if (this.auth.role() !== 'admin') {
    this.router.navigate(['/access-denied']);
    return;
  }
    this.ticketService.resolveTicket(this.id);
    this.ticket = this.ticketService.getTicket(this.id);
  }
}
