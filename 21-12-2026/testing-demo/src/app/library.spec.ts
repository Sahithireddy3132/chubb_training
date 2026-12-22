
import { TestBed } from '@angular/core/testing';
import { LibraryService } from './library';

describe('LibraryService', () => {

  let service: LibraryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LibraryService);
  });

  // Test Case 1: Initial book count
  it('should return initial book count as 50', () => {
    expect(service.getAvailableBooks()).toBe(50);
  });

  // Test Case 2: Add 10 books
  it('should add 10 books', () => {
    service.addBooks(10);

    expect(service.getAvailableBooks()).toBe(60);
  });

  // Test Case 3: Borrow 5 books
  it('should borrow 5 books', () => {
    service.borrowBooks(5);

    expect(service.getAvailableBooks()).toBe(45);
  });

  // Test Case 4: Borrow more books than available
  it('should not borrow books if sufficient books do not exist', () => {
    service.borrowBooks(60);

    expect(service.getAvailableBooks()).toBe(50);
  });

  // Test Case 5: Borrow 10 books and return 5
  it('should borrow 10 books and return 5 books', () => {
    service.borrowBooks(10);
    service.returnBooks(5);

    expect(service.getAvailableBooks()).toBe(45);
  });

  // Test Case 6: Check availability of 20 books
  it('should return true if 20 books are available', () => {
    expect(service.isAvailable(20)).toBe(true);
  });

  // Test Case 7: Check availability of 100 books
  it('should return false if 100 books are not available', () => {
    expect(service.isAvailable(100)).toBe(false);
  });

  // Test Case 8: Attempt to add negative quantity
  it('should not add books if quantity is negative', () => {
    service.addBooks(-10);

    expect(service.getAvailableBooks()).toBe(50);
  });

});
