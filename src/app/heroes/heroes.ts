// Datos que devuelve Dragon Ball API.
export interface HeroApi {
  id: number;
  name: string;
  description: string;
  image: string;
  race: string;
  ki: string;
}

export interface HeroesApiResponse {
  items: HeroApi[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
}

// Nombres usados en tu tabla original.
export interface IHeroes {
  id: number;
  imagen: string;
  nombre: string;
  descripcion: string;
  race: string;
  ki: string;
}
