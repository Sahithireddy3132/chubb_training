
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LibraryService {

  private availableBooks = 50;

  // Return the available book count
  getAvailableBooks(): number {
    return this.availableBooks;
  }

  // Add books
  addBooks(quantity: number): void {
    if (quantity > 0) {
      this.availableBooks += quantity;
    }
  }

  // Borrow books
  borrowBooks(quantity: number): void {
    if (quantity > 0 && this.isAvailable(quantity)) {
      this.availableBooks -= quantity;
    }
  }

  // Return books
  returnBooks(quantity: number): void {
    if (quantity > 0) {
      this.availableBooks += quantity;
    }
  }

  // Check book availability
  isAvailable(quantity: number): boolean {
    return quantity > 0 && quantity <= this.availableBooks;
  }
}
