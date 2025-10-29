import { Component, signal, inject, computed } from '@angular/core';

import { List } from "../../components/list/list";
import { GifsService } from '../../services/gifs-service';

@Component({
  selector: 'app-trending-page',
  imports: [List],
  templateUrl: './trending-page.html',
  styleUrl: './trending-page.css',
})
export default class TrendingPage {
  gifsService = inject( GifsService );

  // Señal computada
  // gifs = computed( () => this.gifsService.trendingGifs() );

  // Una señal computada es un valor de solo lectura que se calcula automaticamente a partir de otros valores. Se actualiza automaticamente cuando los valores de los que dependen cambian, lo que ayuda a mantener la reactividad en las aplicaciones.
}
