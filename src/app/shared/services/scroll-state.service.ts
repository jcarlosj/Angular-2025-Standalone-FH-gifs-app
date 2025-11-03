import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ScrollStateService {
  trendingScrollState = signal<number>( 0 );    // Guarda la posicion de scroll vertical en pixeles para la pagina de trending

  // Se pueden agregar mas señales para otras paginas si es necesario
  // Se recomienda usar un servicio dedicado para manejar el estado del scroll en diferentes partes de la aplicación
  // Se puede expandir este servicio para incluir métodos que restauren la posición del scroll cuando se navega de regreso a una página, por ejemplo, usando un Record o un Map
  pagesScrollState = signal<Record<string, number>>({
    // 'trending': 0,
    // 'search': 0,
    // 'favorites': 0,
  });   // Guarda la posicion de scroll vertical para diferentes paginas, clave: nombre de la pagina, valor: posicion en pixeles
}
