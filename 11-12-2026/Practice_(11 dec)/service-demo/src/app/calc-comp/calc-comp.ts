
import { Component } from '@angular/core';
import { CalcService } from '../calc-service';

@Component({
  selector: 'app-calc-comp',
  standalone: true,
  imports: [],
  templateUrl: './calc-comp.html',
  styleUrl: './calc-comp.css'
})
export class CalcComp {

  result: number | null = null;
  operation: string = '';

  constructor(private calcService: CalcService) {}

  add() {
    this.result = this.calcService.add(3, 4);
    this.operation = 'Addition';
  }

  sub() {
    this.result = this.calcService.sub(3, 4);
    this.operation = 'Subtraction';
  }

  mul() {
    this.result = this.calcService.mul(3, 4);
    this.operation = 'Multiplication';
  }

  div() {
    this.result = this.calcService.div(3, 4);
    this.operation = 'Division';
  }

}

