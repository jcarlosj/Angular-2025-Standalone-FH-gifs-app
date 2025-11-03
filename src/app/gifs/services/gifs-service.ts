import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';

import type { GiphyResponse } from '../interfaces/giphy.interfaces';
import { Gif } from '../interfaces/gif-interface';
import { GifMapper } from '../mapper/gif.mapper';
import { map, Observable, tap } from 'rxjs';
import TrendingPage from '../pages/trending-page/trending-page';

const GIFS_KEY = 'historyGifs';

const loadFromLocalStorage = () => {
  const gifsFromLocalStorage = localStorage.getItem(GIFS_KEY) || '{}';            // Record<string, Gif[]>

  return JSON.parse(gifsFromLocalStorage) as Record<string, Gif[]>;
}

@Injectable({
  providedIn: 'root'
})
export class GifsService {
  private http = inject( HttpClient );

  // Agrupar los gifs de trending en grupos de 3
  trendingGifGrouped = computed<Gif[][]>( () => {
    const groups = [];

    for( let i = 0; i < this.trendingGifs().length; i += 3 ) {
      groups.push( this.trendingGifs().slice( i, i + 3 ) );
    }

    console.log(groups);
    return groups;
  });

  trendingGifs = signal<Gif[]>([]);   // Requerimos que los datos se guarden en un array de arrays, asi: [ [ gif, gif, gif ], [ gif, gif, gif ], ... ]
  trendingGifsLoading = signal<boolean>( false );
  trendingPage = signal<number>(0);   // Pagina actual de gifs de trending
  // Record es un generico incorporado en TypeScript que permite definir un objeto cuyas claves y valores tienen tipos específicos.
  searchHistory = signal<Record<string, Gif[]>>( loadFromLocalStorage() );                            // Historial de busquedas ( clave: termino de busqueda, valor: array de gifs )
  searchHistoryKeys = computed( () => Object.keys( this.searchHistory() ) );    // Claves del historial de busquedas, cada vez que se actualice el historial, se recalcula o refresca gracias a computed

  // Efecto secundario ( effect ) para guardar en localStorage el historial de busquedas, es decir: cada que searchHistory cambie, se ejecuta este efecto
  saveGifsToLocalStorage = effect( () => {
    localStorage.setItem(GIFS_KEY, JSON.stringify( this.searchHistory() ));
  });

  constructor() {
    this.loadTrendingGifs();
    console.log( 'GifsService' );
  }

  loadTrendingGifs() {

    // Evitar llamadas concurrentes
    if( this.trendingGifsLoading() )
      return;

    this.trendingGifsLoading.set( true );                              // Indicamos que estamos cargando los gifs de trending

    this.http.get<GiphyResponse>(`${ environment.apiUrlGiphy }/gifs/trending`, {
      params: {
        api_key: environment.apiKeyGiphy,
        limit: 20,
        offset: this.trendingPage() * 20    // Paginacion: cada pagina tiene 20 gifs
      }
    }).subscribe( ( res ) => {
      // console.log({ res });
      const gifs = GifMapper.mapGiphyItemsToGifArray( res.data );                   // Mapea solo los campos que nos interesan de la peticion

      this.trendingGifs.update( ( currentGifs ) => [ ...currentGifs, ...gifs ] );   // Actualizamos el Signal con los nuevos gifs ( agregandolos al final )
      this.trendingPage.update( ( currentPage ) => currentPage + 1 );               // Incrementamos la pagina actual
      this.trendingGifsLoading.set( false );                                        // Actualizamos nuestros datos en el Signal
      console.log({ gifs });                                                        // Mostramos los datos procesados por el Mapper
    });
  }

  searchGifs( query: string ) : Observable<Gif[]> {
    return this.http.get<GiphyResponse>(`${ environment.apiUrlGiphy }/gifs/search`, {
      params: {
        api_key: environment.apiKeyGiphy,
        q: query,
        limit: 20
      }
    })
    .pipe(
      // Disparar efectos secundarios sin modificar la respuesta
      tap( ( res ) => {
        console.log({ res });
      }),
      map( ( res ) => GifMapper.mapGiphyItemsToGifArray( res.data ) ),
      // TODO: Historial de busquedas
      tap( ( gifs ) => {
        const currentHistory = this.searchHistory();

        this.searchHistory.update( ( history ) => ({
          ...history,
          [ query.toLowerCase() ]: gifs
        }));

        console.log({ currentHistory, updatedHistory: this.searchHistory() });
      })
    );
  }

  getHistoryGifs( query: string ) : Gif[] {
    return this.searchHistory()[ query.toLowerCase() ] ?? [];
  }
}
