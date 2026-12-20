import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TicketService } from '../ticket-service';

@Component({
  imports: [RouterLink],
  selector: 'app-medium-tickets',
  styleUrl: './medium-tickets.css',
  templateUrl: './medium-tickets.html',
})
export class MediumTickets {
  ticketService = inject(TicketService);
}
