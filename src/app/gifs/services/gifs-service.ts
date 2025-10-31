import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';

import type { GiphyResponse } from '../interfaces/giphy.interfaces';
import { Gif } from '../interfaces/gif-interface';
import { GifMapper } from '../mapper/gif.mapper';

@Injectable({
  providedIn: 'root'
})
export class GifsService {
  private http = inject( HttpClient );
  trendingGifs = signal<Gif[]>([]);
  trendingGifsLoading = signal<boolean>( true );

  constructor() {
    this.loadTrendingGifs();
    console.log( 'GifsService' );
  }

  loadTrendingGifs() {
    this.http.get<GiphyResponse>(`${ environment.apiUrlGiphy }/gifs/trending`, {
      params: {
        api_key: environment.apiKeyGiphy,
        limit: 20
      }
    }).subscribe( ( res ) => {
      // console.log({ res });
      const gifs = GifMapper.mapGiphyItemsToGifArray( res.data );   // Mapea solo los campos que nos interesan de la peticion
      this.trendingGifs.set( gifs );
      this.trendingGifsLoading.set( false );                             // Actualizamos nuestros datos en el Signal
      console.log({ gifs });                                          // Mostramos los datos procesados por el Mapper
    });
  }

  searchGifs( query: string ) {
    this.http.get<GiphyResponse>(`${ environment.apiUrlGiphy }/gifs/search`, {
      params: {
        api_key: environment.apiKeyGiphy,
        q: query,
        limit: 20
      }
    }).subscribe( ( res ) => {
      // console.log({ res });
      const gifs = GifMapper.mapGiphyItemsToGifArray( res.data );   // Mapea solo los campos que nos interesan de la peticion

      console.log({ search: gifs });                                          // Mostramos los datos procesados por el Mapper
    });
  }
}
