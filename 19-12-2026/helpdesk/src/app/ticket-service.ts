import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class TicketService {

   tickets = signal([
  { id: 101, issue: 'Laptop not working', department: 'IT', priority: 'High', status: 'Resolved' },
  { id: 102, issue: 'VPN connection failed', department: 'Finance', priority: 'High', status: 'Resolved' },
  { id: 103, issue: 'Password reset', department: 'HR', priority: 'Low', status: 'Resolved' },
  { id: 104, issue: 'Printer not responding', department: 'HR', priority: 'Medium', status: 'Open' },
  { id: 105, issue: 'Software installation', department: 'IT', priority: 'Low', status: 'Resolved' },
  { id: 106, issue: 'Email access issue', department: 'Finance', priority: 'Medium', status: 'Open' },
]);

  getTicket(id: number) {
    return this.tickets().find(ticket => ticket.id === id);
  }

  getTotalTickets() {
    return this.tickets().length;
  }

  getOpenTickets() {
    return this.tickets().filter(
      ticket => ticket.status === 'Open'
    ).length;
  }

  getResolvedTickets() {
    return this.tickets().filter(
      ticket => ticket.status === 'Resolved'
    ).length;
  }

  resolveTicket(id: number) {
    this.tickets.update(tickets =>
      tickets.map(ticket =>
        ticket.id === id
          ? { ...ticket, status: 'Resolved' }
          : ticket
      )
    );
  }
}