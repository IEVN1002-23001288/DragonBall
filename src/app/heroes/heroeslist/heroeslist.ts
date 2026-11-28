import { ChangeDetectorRef, Component, OnInit, inject, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { IHeroes } from '../heroes';
import { HeroesService } from '../heroes.service';

@Component({
  selector: 'app-heroeslist',
  standalone: false,
  styleUrl: './heroeslist.css',
  templateUrl: './heroeslist.html',
})
export class Heroeslist implements OnInit {
  private readonly heroesService = inject(HeroesService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);

  imageWidth: number = 40;
  imageMargin: number = 2;
  muestraImage: boolean = true;
  listFilter: string = '';
  heroes: IHeroes[] = [];
  cargando = false;
  error = '';

  ngOnInit(): void {
    this.cargarHeroes();
  }

  showImage(): void {
    this.muestraImage = !this.muestraImage;
  }

  cargarHeroes(): void {
    if (this.cargando) return;
    this.cargando = true;
    this.error = '';
    this.heroesService.getHeroes().pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => {
        this.cargando = false;
        this.cdr.markForCheck();
      })
    ).subscribe({
      next: heroes => {
        this.heroes = heroes;
        this.cdr.markForCheck();
      },
      error: err => {
        console.error('Error al consultar Dragon Ball API:', err);
        this.error = 'No se pudieron cargar los héroes. Revisa tu conexión a internet e inténtalo de nuevo.';
        this.cdr.markForCheck();
      },
    });
  }
}
