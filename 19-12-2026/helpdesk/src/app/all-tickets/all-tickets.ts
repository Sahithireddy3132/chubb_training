import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TicketService } from '../ticket-service';

@Component({
  imports: [RouterLink],
  selector: 'app-all-tickets',
  styleUrl: './all-tickets.css',
  templateUrl: './all-tickets.html',
})
export class AllTickets {
  ticketService = inject(TicketService);
}