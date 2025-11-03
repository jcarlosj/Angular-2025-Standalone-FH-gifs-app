import { Component, inject, viewChild, ElementRef } from '@angular/core';

import { GifsService } from '../../services/gifs-service';
import { ScrollStateService } from 'src/app/shared/services/scroll-state.service';

@Component({
  selector: 'app-trending-page',
  imports: [],
  templateUrl: './trending-page.html',
  styleUrl: './trending-page.css',
})
export default class TrendingPage {
  gifsService = inject(GifsService);
  scrollStateService = inject(ScrollStateService);

  scrollDivRef = viewChild<ElementRef<HTMLDivElement>>('groupDiv');   // Referencia al div que contiene los gifs usando la referencia de plantilla #groupDiv

  // Señal computada
  // gifs = computed( () => this.gifsService.trendingGifs() );
  // Una señal computada es un valor de solo lectura que se calcula automaticamente a partir de otros valores. Se actualiza automaticamente cuando los valores de los que dependen cambian, lo que ayuda a mantener la reactividad en las aplicaciones.

  // Ciclo de vida del componente: despues de que la vista ha sido inicializada
  // Se usa para manipular el DOM o inicializar componentes que dependen de la vista, en nuestro caso, para restaurar la posicion del scroll vertical
  ngAfterViewInit() {
    // Restaurar la posicion del scroll vertical al valor guardado en el servicio de estado del scroll
    const scrollDivEl = this.scrollDivRef()?.nativeElement;    // scrollDivRef es un ElementRef, por lo que para acceder al elemento DOM nativo, usamos la propiedad nativeElement

    // Verificamos si el elemento existe. Solo existe cuando la vista ha sido inicializada.
    if ( ! scrollDivEl )
      return;

    scrollDivEl.scrollTop = this.scrollStateService.trendingScrollState();    // Obtenemos la posicion guardada del scroll vertical y Restauramos la posicion del scroll vertical
    // NOTA: Se recomienda que al destruir el componente.
  }

  onScroll(event: Event) {
    const additionalHeight = 300;   // Altura adicional para activar la carga antes de llegar al final (altura adicional antes del final)

    // console.log( event );
    const scrollDivEl = this.scrollDivRef()?.nativeElement;    // scrollDivRef es un ElementRef, por lo que para acceder al elemento DOM nativo, usamos la propiedad nativeElement

    // Verificamos si el elemento existe. Solo existe cuando la vista ha sido inicializada.
    if (!scrollDivEl)
      return;

    const scrollTop = scrollDivEl.scrollTop;           // Distancia desde la parte superior del contenedor hasta la parte superior del contenido visible
    const scrollHeight = scrollDivEl.scrollHeight;     // Altura total del contenido, incluyendo el contenido no visible debido al desbordamiento
    const clientHeight = scrollDivEl.clientHeight;     // Altura del contenedor visible

    // console.log({ scrollTop, scrollHeight, clientHeight, scrollTotal: scrollTop + clientHeight });
    const isAtBottom = scrollTop + clientHeight + additionalHeight >= scrollHeight;   // Verifica si el usuario ha llegado al final del contenedor.
    this.scrollStateService.trendingScrollState.set( scrollTop );                     // Guarda la posicion actual del scroll vertical, para restaurarla despues si es necesario
    console.log({ isAtBottom });

    // Valida que se ha llegado al final del contenedor que despliega los gifs
    if (isAtBottom) {
      console.log('Cargar mas gifs de trending...');
      // Aqui se podria llamar a un metodo del servicio para cargar mas gifs
      this.gifsService.loadTrendingGifs();    // Carga mas gifs de trending
    }
  }
}
