import { Component, inject } from '@angular/core';

import { List } from '../../components/list/list';
import { GifsService } from '../../services/gifs-service';

@Component({
  selector: 'app-search-page',
  imports: [List],
  templateUrl: './search-page.html',
  styleUrl: './search-page.css',
})
export default class SearchPage {
  gifsService = inject( GifsService );

  onSearch(query: string) {
    console.log({ query });
    this.gifsService.searchGifs( query );
  }
}
