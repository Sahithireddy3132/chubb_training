import { Inject, Injectable, Service } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class Discount {
    getDiscountPercentage(): number {
        return 10; // Example: 10% discount
    }
}
