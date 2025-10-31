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
      // console.log({ res });
      const gifs = GifMapper.mapGiphyItemsToGifArray( res.data );   // Mapea solo los campos que nos interesan de la peticion
      this.gifs.set( gifs );
      console.log({ search: gifs });                                          // Mostramos los datos procesados por el Mapper
    });
  }
}
