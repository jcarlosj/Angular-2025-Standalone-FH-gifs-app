import { Component, inject, viewChild, ElementRef } from '@angular/core';

import { GifsService } from '../../services/gifs-service';

@Component({
  selector: 'app-trending-page',
  imports: [],
  templateUrl: './trending-page.html',
  styleUrl: './trending-page.css',
})
export default class TrendingPage {
  gifsService = inject( GifsService );

  scrollDivRef = viewChild<ElementRef>('groupDiv');   // Referencia al div que contiene los gifs usando la referencia de plantilla #groupDiv

  // Señal computada
  // gifs = computed( () => this.gifsService.trendingGifs() );

  // Una señal computada es un valor de solo lectura que se calcula automaticamente a partir de otros valores. Se actualiza automaticamente cuando los valores de los que dependen cambian, lo que ayuda a mantener la reactividad en las aplicaciones.
  onScroll( event: Event ) {
    // console.log( event );
    const scrollDivEl = this.scrollDivRef()?.nativeElement as HTMLElement;    // scrollDivRef es un ElementRef, por lo que para acceder al elemento DOM nativo, usamos la propiedad nativeElement
    console.log( scrollDivEl );
  }
}
