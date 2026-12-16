import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CricketScoreService {

  private score = new BehaviorSubject<number>(0);

  score$ = this.score.asObservable();

  addRuns(runs: number) {
    this.score.next(this.score.value + runs);
  }

  resetScore() {
    this.score.next(0);
  }

}