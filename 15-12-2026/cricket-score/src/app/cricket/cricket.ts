import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { CricketScoreService } from '../services/cricket-score';

@Component({
  imports: [AsyncPipe],
  selector: 'app-cricket',
  styleUrl: './cricket.css',
  templateUrl: './cricket.html',
})
export class Cricket {

  cricketService = inject(CricketScoreService);

  score$ = this.cricketService.score$;

  user1: Observable<number> | null = null;
  user2: Observable<number> | null = null;

  addRuns(runs: number) {
    this.cricketService.addRuns(runs);
  }

  resetScore() {
    this.cricketService.resetScore();
  }

  subscribeUser1() {
    this.user1 = this.cricketService.score$;
  }

  subscribeUser2() {
    this.user2 = this.cricketService.score$;
  }

}