import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router'; // ✅ Agregar Router
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../core/services/auth.service';
import { ProductoService, ProductoResponse } from '../../core/services/producto.service';
import { CategoriaService, CategoriaResponse } from '../../core/services/categoria.service';
import { environment } from '../../../environments/environment';
import { FooterComponent } from '../../shared/footer/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FooterComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {

  banners = [
    'assets/img/menu/banner01.png',
    'assets/img/menu/banner02.png',
    'assets/img/menu/banner03.png',
    'assets/img/menu/banner04.png',
    'assets/img/menu/banner05.png'
  ];

  index = 0;
  intervalId!: number;
  usuario: any;

  categories: any[] = [];
  products: ProductoResponse[] = [];

  info = [
    { icon: 'assets/img/menu/nav1.png', number: '11K+', text: 'Clientes satisfechos' },
    { icon: 'assets/img/menu/nav2.png', number: '24-48h', text: 'Entrega rápida' },
    { icon: 'assets/img/menu/nav3.png', number: '100%', text: 'Garantía de calidad' },
    { icon: 'assets/img/menu/nav4.png', number: '4.9/5', text: 'Valoración promedio' }
  ];

  packs = [
    {
      step: 'assets/img/menu/UNOindex.png',
      title: 'ELIGE TUS POLOS',
      text: 'Selecciona 2 o más polos de nuestro catálogo.',
      image: 'assets/img/menu/poloindex2.jpg',
      buttonText: 'VER POLOS',
      categoriaId: 4
    },
    {
      step: 'assets/img/menu/DOSindex.png',
      title: 'ELIGE TU ESTILO',
      text: 'Combina a tu gusto.',
      image: 'assets/img/menu/BaggyIndex3.jpg',
      buttonText: 'VER PANTALONES',
      categoriaId: 5
    },
    {
      step: 'assets/img/menu/TRESindex.png',
      title: 'AÑADE UNA GORRA',
      text: 'Completa tu look con nuestras gorras.',
      image: 'assets/img/menu/hoddiIndex03.jpg',
      buttonText: 'VER GORRAS',
      categoriaId: 6
    }
  ];

  constructor(
    private cdr: ChangeDetectorRef,
    private http: HttpClient,
    private auth: AuthService,
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private router: Router // ✅ Inyectar Router
  ) {}

  ngOnInit(): void {
    this.intervalId = window.setInterval(() => {
      this.index = (this.index + 1) % this.banners.length;
      this.cdr.detectChanges();
    }, 3000);

    this.http.get(`${environment.apiUrl}/usuario/perfil`).subscribe({
      next: (data) => this.usuario = data,
      error: (err) => console.error('No se pudo obtener perfil', err)
    });

    this.cargarCategorias();
    this.cargarProductosDestacados();
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  // ✅ NUEVO: Método para navegar a categoría
  navegarCategoria(categoria: any): void {
    console.log('🔗 Navegando a categoría:', categoria);

    if (categoria.id === 'packs') {
      // ✅ Si es "Packs", navegar con parámetro especial
      this.router.navigate(['/cliente/producto'], {
        queryParams: { packs: 'todos' }
      });
    } else {
      // ✅ Categoría normal
      this.router.navigate(['/cliente/producto'], {
        queryParams: { categoria: categoria.id }
      });
    }
  }

  // ✅ NUEVO: Manejo de error de imagen
  onImageError(event: any): void {
    console.warn('❌ Error al cargar imagen:', event.target.src);
    event.target.src = 'assets/img/productos/default-1.jpg';
  }

  cargarCategorias(): void {
    this.categoriaService.obtenerTodas().subscribe({
      next: (categorias: CategoriaResponse[]) => {
        console.log('📂 Categorías cargadas:', categorias);
        
        const idPolos = categorias.find(c => c.nombreCategoria === 'POLOS')?.idCategoria || 4;
        const idHoodies = categorias.find(c => c.nombreCategoria === 'HOODIES')?.idCategoria || 7;
        const idPantalones = categorias.find(c => c.nombreCategoria === 'PANTALONES')?.idCategoria || 5;
        
        const idsPacks = [
          categorias.find(c => c.nombreCategoria === 'PACK 1')?.idCategoria || 1,
          categorias.find(c => c.nombreCategoria === 'PACK 2')?.idCategoria || 2,
          categorias.find(c => c.nombreCategoria === 'PACK 3')?.idCategoria || 3
        ];

        this.categories = [
          { 
            id: idPolos,
            name: 'Polos', 
            image: 'assets/img/menu/poloindex2.jpg' 
          },
          { 
            id: idHoodies,
            name: 'Hoodies', 
            image: 'assets/img/menu/hoddiIndex03.jpg' 
          },
          { 
            id: idPantalones,
            name: 'Pantalones', 
            image: 'assets/img/menu/BaggyIndex2.png' 
          },
          { 
            id: 'packs',
            idsPacks: idsPacks,
            name: 'Packs', 
            image: 'assets/img/menu/packeteindex04.jpg' 
          }
        ];

        console.log('✅ Categorías mapeadas:', this.categories);
      },
      error: (err) => {
        console.error('❌ Error al cargar categorías:', err);
        this.categories = [
          { id: 4, name: 'Polos', image: 'assets/img/menu/poloindex2.jpg' },
          { id: 7, name: 'Hoodies', image: 'assets/img/menu/hoddiIndex03.jpg' },
          { id: 5, name: 'Pantalones', image: 'assets/img/menu/BaggyIndex2.png' },
          { id: 'packs', idsPacks: [1, 2, 3], name: 'Packs', image: 'assets/img/menu/packeteindex04.jpg' }
        ];
      }
    });
  }

  cargarProductosDestacados(): void {
    this.productoService.obtenerTodos().subscribe({
      next: (productos: ProductoResponse[]) => {
        console.log('⭐ Todos los productos:', productos);
        
        const pack1 = productos.find(p => p.idCategoria === 1 && p.imagenesUrl && p.imagenesUrl.length > 0);
        const pack2 = productos.find(p => p.idCategoria === 2 && p.imagenesUrl && p.imagenesUrl.length > 0);
        const pack3 = productos.find(p => p.idCategoria === 3 && p.imagenesUrl && p.imagenesUrl.length > 0);

        this.products = [pack1, pack2, pack3].filter(p => p !== undefined) as ProductoResponse[];

        console.log('✅ Productos seleccionados para home:', this.products);

        if (this.products.length === 0) {
          this.productoService.obtenerDestacados().subscribe({
            next: (destacados) => {
              this.products = destacados.slice(0, 3);
            }
          });
        }
      },
      error: (err) => {
        console.error('❌ Error al cargar productos:', err);
        this.products = [];
      }
    });
  }
}