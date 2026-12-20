import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TicketService } from '../ticket-service';


@Component({
  imports: [RouterLink],
  selector: 'app-high-tickets',
  styleUrl: './high-tickets.css',
  templateUrl: './high-tickets.html',
})
export class HighTickets {
  ticketService = inject(TicketService);
}
