import { Component, inject } from '@angular/core';
import { TicketService } from '../ticket-service';

@Component({
  imports: [],
  selector: 'app-summary',
  styleUrl: './summary.css',
  templateUrl: './summary.html',
})
export class Summary {
  ticketService = inject(TicketService);

  total = this.ticketService.getTotalTickets();
  open = this.ticketService.getOpenTickets();
  resolved = this.ticketService.getResolvedTickets();
}
