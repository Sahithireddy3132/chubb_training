import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TicketService } from '../ticket-service';

@Component({
  imports: [RouterLink],
  selector: 'app-low-tickets',
  styleUrl: './low-tickets.css',
  templateUrl: './low-tickets.html',
})
export class LowTickets {
  ticketService = inject(TicketService);
}
