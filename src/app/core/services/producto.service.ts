import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface TallaStockDTO {
  idTalla: number;
  nombreTalla: string;
  stock: number;
  disponible: boolean;
}

export interface ComponenteDTO {
  idComponente: number;
  nombreComponente: string;
  tallasDisponibles: TallaStockDTO[];
}

export interface ProductoResponse {
  idProducto: number;
  nombre: string;
  descripcion: string;
  precio: number;
  precioDescuento?: number;
  stock: number;
  categoria: string;
  idCategoria: number;
  destacado: boolean;
  nuevo: boolean;
  tallasDisponibles?: TallaStockDTO[]; // Para productos normales
  imagenesUrl?: string[];
  
  // NUEVOS campos para packs
  esPack?: boolean;
  componentes?: ComponenteDTO[]; // Para productos tipo pack
}

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private apiUrl = `${environment.apiUrl}/productos`;

  // ✅ NUEVO: Cada producto tiene array de 2 imágenes
  private imagenesProductos: { [key: number]: string[] } = {
    // ==================== PACK 1 (IDs 1-7) ====================
    1: [
      'assets/img/productos/pack_hoodie_polos/1boxyfitazul.jpg',
      'assets/img/productos/pack_hoodie_polos/2boxyfitazul.jpg'
    ],
    2: [
      'assets/img/productos/pack_hoodie_polos/1boxyfitverde.jpg',
      'assets/img/productos/pack_hoodie_polos/2boxyfitverde.jpg'
    ],
    3: [
      'assets/img/productos/pack_hoodie_polos/1boxyfitplomo.jpg',
      'assets/img/productos/pack_hoodie_polos/2boxyfitplomo.jpg'
    ],
    4: [
      'assets/img/productos/pack_hoodie_polos/1boxyfitblanco.jpg',
      'assets/img/productos/pack_hoodie_polos/2boxyfitblanco.jpg'
    ],
    5: [
      'assets/img/productos/pack_hoodie_polos/1boxyfitnegro.jpg',
      'assets/img/productos/pack_hoodie_polos/2boxyfitnegro.jpg'
    ],
    6: [
      'assets/img/productos/pack_hoodie_polos/1boxyfitgargola.jpg',
      'assets/img/productos/pack_hoodie_polos/2boxyfitgargola.jpg'
    ],
    7: [
      'assets/img/productos/pack_hoodie_polos/1boxyfitmarron.jpg',
      'assets/img/productos/pack_hoodie_polos/2boxyfitmarron.jpg'
    ],

    // ==================== PACK 2 (IDs 8-13) ====================
    8: [
      'assets/img/productos/pack_urbano/1pantalon_baggy_jean_tribalNG_polo.jpg',
      'assets/img/productos/pack_urbano/2pantalon_baggy_jean_tribalNG_polo.jpg'
    ],
    9: [
      'assets/img/productos/pack_urbano/1pantalon_baggy_jean_VintageH_polo.jpg',
      'assets/img/productos/pack_urbano/2pantalon_baggy_jean_VintageH_polo.jpg'
    ],
    10: [
      'assets/img/productos/pack_urbano/1pantalon_baggy_jean_Oxido_polo.jpg'
    ],
    11: [
      'assets/img/productos/pack_urbano/1pantalon_baggy_jean_celeste_polo.jpg',
      'assets/img/productos/pack_urbano/2pantalon_baggy_jean_celeste_polo.jpg'
    ],
    12: [
      'assets/img/productos/pack_urbano/1pant_cargo_Be_polo.jpg'
    ],
    13: [
      'assets/img/productos/pack_urbano/1pantalon_baggy_jean_AcidWash_polo.jpg',
      'assets/img/productos/pack_urbano/2pantalon_baggy_jean_AcidWash_polo.jpg'
    ],

    // ==================== PACK 3 (IDs 14-19) ====================
    14: [
      'assets/img/productos/pack_streetwear/1zip_hoodie_RJ_buzo_oversive_NG.jpg',
      'assets/img/productos/pack_streetwear/2zip_hoodie_RJ_buzo_oversive_NG.jpg'
    ],
    15: [
      'assets/img/productos/pack_streetwear/1zip_hoodies_rojo_buzo_oversive_plomo.jpg',
      'assets/img/productos/pack_streetwear/2zip_hoodies_rojo_buzo_oversive_plomo..jpg'
    ],
    16: [
      'assets/img/productos/pack_streetwear/1zip_hoodie_agatha_buzo_oversive_agatha.jpg',
      'assets/img/productos/pack_streetwear/2zip_hoodie_agatha_buzo_oversive_agatha.jpg'
    ],
    17: [
      'assets/img/productos/pack_streetwear/1zip_hoodies_buzo_oversive.jpg',
      'assets/img/productos/pack_streetwear/2zip_hoodies_buzo_oversive.jpg'
    ],
    18: [
      'assets/img/productos/pack_streetwear/1zip_hoodie_plomo_buzo_oversive_plomo.jpg',
      'assets/img/productos/pack_streetwear/2zip_hoodie_plomo_buzo_oversive_plomo.jpg'
    ],
    19: [
      'assets/img/productos/pack_streetwear/1balaclava_buzo_oversize.jpg',
      'assets/img/productos/pack_streetwear/2balaclava_buzo_oversize.jpg'
    ],

    // ==================== POLOS (IDs 20-26) ====================
    20: [
      'assets/img/productos/polos/1Polo_Smoking_Boxy_over.jpg',
      'assets/img/productos/polos/2Polo_Smoking_Boxy_over.jpg'
    ],
    21: [
      'assets/img/productos/polos/1Polo_Grin_Boxy_over.jpg',
      'assets/img/productos/polos/2Polo_Grin_Boxy_over.jpg'
    ],
    22: [
      'assets/img/productos/polos/1Polo_NG_Eternal_boxy_over.jpeg',
      'assets/img/productos/polos/2Polo_NG_Eternal_boxy_over.jpeg'
    ],
    23: [
      'assets/img/productos/polos/1Polo_Manga_larga_NG_con_mangas_BL_boxy_fit.jpg',
      'assets/img/productos/polos/2Polo_Manga_larga_NG_con_mangas_BL_boxy_fit.jpg'
    ],
    24: [
      'assets/img/productos/polos/1Polo_Manga_larga_AC_con_mangas_NG_boxy fit.jpeg'
    ],
    25: [
      'assets/img/productos/polos/1Manga_larga_NG_con_mangas_BL_boxy_fit.jpeg'
    ],
    26: [
      'assets/img/productos/polos/1Polo_Malla_deportivo_Rojo_Kraniet_corte_boxy_fit.jpg',
      'assets/img/productos/polos/2Polo_Malla_deportivo_Rojo_Kraniet_corte_boxy_fit.jpg'
    ],

    // ==================== PANTALONES (IDs 27-32) ====================
    27: [
      'assets/img/productos/pantalones/1Pantalon_extra_baggy_brillos_Ng.jpg',
      'assets/img/productos/pantalones/2Pantalon_extra_baggy_brillos_Ng.jpg'
    ],
    28: [
      'assets/img/productos/pantalones/1Pantalon_Flare_multicargo_Ng.jpg',
      'assets/img/productos/pantalones/2Pantalon_Flare_multicargo_Ng.jpg'
    ],
    29: [
      'assets/img/productos/pantalones/1Pantalon_Flare_Blue.jpg',
      'assets/img/productos/pantalones/2Pantalon_Flare_Blue.jpg'
    ],
    30: [
      'assets/img/productos/pantalones/1Pantalon_Baggy_Jean_Celeste_Unisex.jpg',
      'assets/img/productos/pantalones/2Pantalon_Baggy_Jean_Celeste_Unisex.jpg'
    ],
    31: [
      'assets/img/productos/pantalones/1Pantalon_baggy_Jean_Mocca.jpg',
      'assets/img/productos/pantalones/2Pantalon_baggy_Jean_Mocca.jpg'
    ],
    32: [
      'assets/img/productos/pantalones/1Pantalon_baggy_RawnDenim.jpg',
      'assets/img/productos/pantalones/2Pantalon_baggy_RawnDenim.jpg'
    ],

    // ==================== GORRAS (IDs 33-36) ====================
    33: [
      'assets/img/productos/gorras/newyorkrojo.jpg',
      'assets/img/productos/gorras/newyorkrojo2.jpg'
    ],
    34: [
      'assets/img/productos/gorras/losangelesnegro.jpg',
      'assets/img/productos/gorras/los-angelesnegro2.jpg'
    ],
    35: [
       'assets/img/productos/gorras/rebelstreet.png'
    ],
    36: [
      'assets/img/productos/gorras/thefarm.jpg'
    ],

    // ==================== HOODIES (IDs 37-42) ====================
    37: [
      'assets/img/productos/hoodies/1Poleras_Boxy_Fit_Negro_Unisex.jpg',
      'assets/img/productos/hoodies/2Poleras_Boxy_Fit_Negro_Unisex.jpg'
    ],
    38: [
      'assets/img/productos/hoodies/1Poleras_Boxy_Fit_Gargola_Unisex.jpg',
      'assets/img/productos/hoodies/2Poleras_Boxy_Fit_Gargola_Unisex.jpg'
    ],
    39: [
       'assets/img/productos/hoodies/1Poleras_Boxy_Fit_Blanco_Unisex.jpg',
       'assets/img/productos/hoodies/2Poleras_Boxy_Fit_Blanco_Unisex.jpg'
    ],
    40: [
      'assets/img/productos/hoodies/Zip_hoodie_Boxy_fit_Rj.jpg'
    ],
    41: [
      'assets/img/productos/hoodies/Zip_hoodie_Boxy_fit_Ng.jpg'
    ],
    42: [
      'assets/img/productos/hoodies/Zip_hoodie_Boxy_fit_Plomo.jpg'
    ],
  };
  
  constructor(private http: HttpClient) {}

  private imagenesDefault = [
    'assets/img/productos/default-1.jpg',
    'assets/img/productos/default-2.jpg'
  ];

  private agregarImagenes(productos: ProductoResponse[]): ProductoResponse[] {
    return productos.map((producto) => ({
      ...producto,
      imagenesUrl: this.imagenesProductos[producto.idProducto] || this.imagenesDefault,
    }));
  }

  obtenerTodos(): Observable<ProductoResponse[]> {
    return this.http
      .get<ProductoResponse[]>(this.apiUrl)
      .pipe(map((productos) => this.agregarImagenes(productos)));
  }

  obtenerPorId(id: number): Observable<ProductoResponse> {
    return this.http.get<ProductoResponse>(`${this.apiUrl}/${id}`).pipe(
      map((producto) => ({
        ...producto,
        imagenesUrl: this.imagenesProductos[producto.idProducto] || this.imagenesDefault,
      })),
    );
  }

  obtenerDestacados(): Observable<ProductoResponse[]> {
    return this.http
      .get<ProductoResponse[]>(`${this.apiUrl}/destacados`)
      .pipe(map((productos) => this.agregarImagenes(productos)));
  }

  obtenerNuevos(): Observable<ProductoResponse[]> {
    return this.http
      .get<ProductoResponse[]>(`${this.apiUrl}/nuevos`)
      .pipe(map((productos) => this.agregarImagenes(productos)));
  }

  obtenerPorCategoria(idCategoria: number): Observable<ProductoResponse[]> {
    return this.http
      .get<ProductoResponse[]>(`${this.apiUrl}/categoria/${idCategoria}`)
      .pipe(map((productos) => this.agregarImagenes(productos)));
  }

  buscar(termino: string): Observable<ProductoResponse[]> {
    return this.http
      .get<ProductoResponse[]>(`${this.apiUrl}/buscar`, {
        params: { termino },
      })
      .pipe(map((productos) => this.agregarImagenes(productos)));
  }

  obtenerOfertas(): Observable<ProductoResponse[]> {
    return this.http
      .get<ProductoResponse[]>(`${this.apiUrl}/ofertas`)
      .pipe(map((productos) => this.agregarImagenes(productos)));
  }

  filtrar(filtros: {
    categoria?: number;
    precioMin?: number;
    precioMax?: number;
    destacado?: boolean;
  }): Observable<ProductoResponse[]> {
    let params: any = {};

    if (filtros.categoria) params.categoria = filtros.categoria.toString();
    if (filtros.precioMin) params.precioMin = filtros.precioMin.toString();
    if (filtros.precioMax) params.precioMax = filtros.precioMax.toString();
    if (filtros.destacado !== undefined) params.destacado = filtros.destacado.toString();

    return this.http
      .get<ProductoResponse[]>(`${this.apiUrl}/filtrar`, { params })
      .pipe(map((productos) => this.agregarImagenes(productos)));
  }

  /**
   * Método para actualizar el mapeo de imágenes dinámicamente
   */
  actualizarImagenesProducto(idProducto: number, rutasImagenes: string[]): void {
    this.imagenesProductos[idProducto] = rutasImagenes;
  }
}
