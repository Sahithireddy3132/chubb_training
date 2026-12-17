import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Users } from './users/users';
import { UserSearch } from './user-search/user-search';
import { UserMergeMap } from './user-merge-map/user-merge-map';
import { Debounce } from './debounce/debounce';

@Component({
  imports: [RouterOutlet, Users, UserSearch, UserMergeMap, Debounce],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('http-demo');
}
