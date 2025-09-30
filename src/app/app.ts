import { Component } from '@angular/core';

import { SearchBarComponent } from './search-bar/search-bar';
import { SearchResultsComponent } from './search-results/search-results';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SearchBarComponent, SearchResultsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  searchQuery: string = '';

  handleSearch(query: string) {
    this.searchQuery = query;
  }
}
