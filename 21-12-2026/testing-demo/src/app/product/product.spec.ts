
import { TestBed } from '@angular/core/testing';
import { Product } from './product';
import { Discount } from '../discount';
import { describe, it, expect, vi } from 'vitest';

describe('Product Component', () => {

  it('should calculate final price with 10% discount', () => {
    const mockDiscountService = {
      getDiscountPercentage: vi.fn().mockReturnValue(10)
    };

    TestBed.configureTestingModule({
      imports: [Product],
      providers: [{ provide: Discount, useValue: mockDiscountService }]
    });

    const fixture = TestBed.createComponent(Product);
    const component = fixture.componentInstance;

    component.calculateFinalPrice();

    expect(component.finalPrice).toBe(1800);
    expect(mockDiscountService.getDiscountPercentage).toHaveBeenCalledTimes(1);
  });

  it('should calculate final price with 25% discount', () => {
    const mockDiscountService = {
      getDiscountPercentage: vi.fn().mockReturnValue(25)
    };

    TestBed.configureTestingModule({
      imports: [Product],
      providers: [{ provide: Discount, useValue: mockDiscountService }]
    });

    const fixture = TestBed.createComponent(Product);
    const component = fixture.componentInstance;

    component.calculateFinalPrice();

    expect(component.finalPrice).toBe(1500);
    expect(mockDiscountService.getDiscountPercentage).toHaveBeenCalledTimes(1);
  });

  it('should calculate final price with 0% discount', () => {
    const mockDiscountService = {
      getDiscountPercentage: vi.fn().mockReturnValue(0)
    };

    TestBed.configureTestingModule({
      imports: [Product],
      providers: [{ provide: Discount, useValue: mockDiscountService }]
    });

    const fixture = TestBed.createComponent(Product);
    const component = fixture.componentInstance;

    component.calculateFinalPrice();

    expect(component.finalPrice).toBe(2000);
    expect(mockDiscountService.getDiscountPercentage).toHaveBeenCalledTimes(1);
  });

  it('should calculate final price with 50% discount', () => {
    const mockDiscountService = {
      getDiscountPercentage: vi.fn().mockReturnValue(50)
    };

    TestBed.configureTestingModule({
      imports: [Product],
      providers: [{ provide: Discount, useValue: mockDiscountService }]
    });

    const fixture = TestBed.createComponent(Product);
    const component = fixture.componentInstance;

    component.calculateFinalPrice();

    expect(component.finalPrice).toBe(1000);
    expect(mockDiscountService.getDiscountPercentage).toHaveBeenCalledTimes(1);
  });

});
