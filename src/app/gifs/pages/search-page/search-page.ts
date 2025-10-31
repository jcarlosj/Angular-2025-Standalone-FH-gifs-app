import { Component, inject, signal } from '@angular/core';

import { List } from '../../components/list/list';
import { GifsService } from '../../services/gifs-service';
import { Gif } from '../../interfaces/gif-interface';
import { GifMapper } from '../../mapper/gif.mapper';

@Component({
  selector: 'app-search-page',
  imports: [List],
  templateUrl: './search-page.html',
  styleUrl: './search-page.css',
})
export default class SearchPage {
  gifsService = inject( GifsService );

  gifs = signal<Gif[]>([]);

  onSearch(query: string) {
    console.log({ query });
    this.gifsService.searchGifs( query ).subscribe( ( res ) => {

      this.gifs.set( res );                                          // Mostramos los datos procesados por el Mapper
      console.log({ res });
    });
  }
}
