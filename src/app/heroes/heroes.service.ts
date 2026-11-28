import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, forkJoin, map, of, switchMap } from 'rxjs';
import { HeroApi, HeroesApiResponse, IHeroes } from './heroes';

@Injectable({ providedIn: 'root' })
export class HeroesService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://dragonball-api.com/api/characters';

  private getPage(page: number): Observable<HeroesApiResponse> {
    const params = new HttpParams().set('page', page).set('limit', 10);
    return this.http.get<HeroesApiResponse>(this.apiUrl, { params });
  }

  // Carga todas las páginas para que el filtro original busque en toda la lista.
  getHeroes(): Observable<IHeroes[]> {
    return this.getPage(1).pipe(
      switchMap(first => {
        const pages = Array.from({ length: Math.max(0, first.meta.totalPages - 1) },
          (_, i) => this.getPage(i + 2));
        return pages.length
          ? forkJoin(pages).pipe(map(rest => [first, ...rest]))
          : of([first]);
      }),
      map(pages => pages.flatMap(page => page.items).map(hero => this.convertir(hero)))
    );
  }

  private convertir(hero: HeroApi): IHeroes {
    return {
      id: hero.id,
      imagen: hero.image,
      nombre: hero.name,
      descripcion: hero.description,
      race: hero.race,
      ki: hero.ki,
    };
  }
}
