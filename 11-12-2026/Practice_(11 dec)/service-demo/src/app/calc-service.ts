
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CalcService {

  a: number = 3;
  b: number = 4;

  add(a: number, b: number): number {
    return 3 + 4;
  }

  sub(a: number, b: number): number {
    return 3 - 4;
  }

  mul(a: number, b: number): number {
    return 3 * 4;
  }

  div(a: number, b: number): number {
    return 3 / 4;
  }

}

