import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';
import { Counter } from './counter/counter'; 
import { Error } from './error/error';
import { Temperature } from './temperature/temperature';
import { IntervalCounter } from './interval-counter/interval-counter';
import { CountDown } from './count-down/count-down';
import { Employee } from './employee/employee';
import { Timer } from './timer/timer';
import { TimerRepeating } from './timer-repeating/timer-repeating';
import { Map } from './map/map';
import { Filter } from './filter/filter';
import { RxjsOperators } from './rxjs-operators/rxjs-operators';
import { Broadcast } from './broadcast/broadcast';
import { Notifications } from './notifications/notifications';
import { BehaviourSubject } from './behaviour-subject/behaviour-subject';
import { ShoppingCart } from './shopping-cart/shopping-cart';

@Component({
  imports: [RouterOutlet, RxjsDemo, Counter, Error, Temperature, IntervalCounter, CountDown, Employee, Timer, TimerRepeating, Map, Filter, RxjsOperators, Broadcast, Notifications, BehaviourSubject, ShoppingCart],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('rxjs');
}
