import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { CategoriaService, CategoriaResponse } from '../../core/services/categoria.service';
import { ProductoService, ProductoResponse } from '../../core/services/producto.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  isLogged = false;
  rol: string | null = null;
  
  searchTerm: string = '';
  sugerencias: ProductoResponse[] = [];
  
  categorias: CategoriaResponse[] = [];
  dropdownOpen: boolean = false;
  
  
  cartItemCount: number = 0;

  constructor(
    private auth: AuthService,
    private categoriaService: CategoriaService,
    private productoService: ProductoService,
    private router: Router
  ) {
    this.isLogged = this.auth.isLogged();
    this.rol = this.auth.getRol();
  }

  ngOnInit(): void {
    this.cargarCategorias();
    this.cargarCarrito();
  }

  cargarCategorias(): void {
    this.categoriaService.obtenerTodas().subscribe({
      next: (data) => {
        console.log('📂 Categorías cargadas en header:', data);
        this.categorias = data;
      },
      error: (err) => {
        console.error('❌ Error al cargar categorías:', err);
      }
    });
  }

  cargarCarrito(): void {
    // TODO: Implementar lógica real del carrito
    this.cartItemCount = 0;
  }

  toggleDropdown(): void {
    this.dropdownOpen = !this.dropdownOpen;
  }

  closeDropdown(): void {
    this.dropdownOpen = false;
  }
  // ✅ CORREGIDO: Simplificar - cada categoría va a su ID específico
  getCategoriaParams(categoria: CategoriaResponse): any {
    return { categoria: categoria.idCategoria };
  }

  onSearchInput(): void {
    if (this.searchTerm.length >= 2) {
      this.productoService.buscar(this.searchTerm).subscribe({
        next: (productos) => {
          this.sugerencias = productos.slice(0, 5);
          console.log('🔍 Sugerencias:', this.sugerencias);
        },
        error: (err) => {
          console.error('❌ Error en búsqueda:', err);
          this.sugerencias = [];
        }
      });
    } else {
      this.sugerencias = [];
    }
  }

  buscarProductos(): void {
    if (this.searchTerm.trim()) {
      console.log('🔎 Buscando:', this.searchTerm);
      this.sugerencias = [];
      
      this.router.navigate(['/cliente/producto'], {
        queryParams: { busqueda: this.searchTerm }
      });
    }
  }

  seleccionarSugerencia(producto: ProductoResponse): void {
    console.log('✅ Producto seleccionado:', producto);
    this.sugerencias = [];
    this.searchTerm = '';
    
    this.router.navigate(['/cliente/producto', producto.idProducto]);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    
    if (!target.closest('.dropdown')) {
      this.dropdownOpen = false;
    }
    
    if (!target.closest('.search-box')) {
      this.sugerencias = [];
    }
  }

  logout(): void {
    this.auth.logout();
    this.isLogged = false;
    this.router.navigate(['/login']);
  }
}