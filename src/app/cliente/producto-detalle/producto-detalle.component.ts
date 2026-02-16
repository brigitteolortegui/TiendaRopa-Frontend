import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import {
  ProductoService,
  ProductoResponse,
  TallaStockDTO,
} from '../../core/services/producto.service';
import { FooterComponent } from '../../shared/footer/footer.component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [CommonModule, RouterModule, FooterComponent],
  templateUrl: './producto-detalle.component.html',
  styleUrl: './producto-detalle.component.css',
})
export class ProductoDetalleComponent implements OnInit {
  producto: ProductoResponse | null = null;
  // Para productos normales
  tallaSeleccionada: TallaStockDTO | null = null;
  // NUEVO: Para packs (array de tallas, una por componente)
  tallasPackSeleccionadas: (TallaStockDTO | null)[] = [];

  cantidad: number = 1;
  cargando: boolean = true;

  // ✅ NUEVO: Control de imagen en detalle
  imagenDetalleActiva: number = 0;

  constructor(
    private route: ActivatedRoute,
    private productoService: ProductoService,
    private cdr: ChangeDetectorRef // ← Inyectar ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('ProductoDetalleComponent - ngOnInit iniciado');
    
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      console.log('ID del producto:', id);
      
      if (id) {
        this.cargarProducto(id);
      }
    });
  }

  cargarProducto(id: number): void {
    console.log('Cargando producto ID:', id);
    this.cargando = true;
    this.imagenDetalleActiva = 0; // Resetear imagen
    
    this.productoService.obtenerPorId(id).subscribe({
      next: (data) => {
        console.log('Producto recibido:', data);
        this.producto = data;

        // NUEVO: Inicializar array de tallas para packs
        if (data.esPack && data.componentes) {
          this.tallasPackSeleccionadas = new Array(data.componentes.length).fill(null);
          console.log('📦 Es un pack con', data.componentes.length, 'componentes');
        }

        this.cargando = false;
        
        // Forzar detección de cambios
        this.cdr.detectChanges();
        
        console.log('Producto cargado:', {
          nombre: this.producto?.nombre,
          precio: this.producto?.precio,
          stock: this.producto?.stock,
          tallas: this.producto?.tallasDisponibles?.length
        });
      },
      error: (err) => {
        console.error('Error al cargar producto:', err);
        this.cargando = false;
        this.cdr.detectChanges();
        
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudo cargar el producto',
          confirmButtonColor: '#601C1D',
        });
      },
    });
  }

  // ✅ NUEVO: Navegación de carrusel
  siguienteImagen(): void {
    if (!this.producto?.imagenesUrl) return;
    this.imagenDetalleActiva = (this.imagenDetalleActiva + 1) % this.producto.imagenesUrl.length;
  }

  anteriorImagen(): void {
    if (!this.producto?.imagenesUrl) return;
    this.imagenDetalleActiva = this.imagenDetalleActiva === 0 
      ? this.producto.imagenesUrl.length - 1 
      : this.imagenDetalleActiva - 1;
  }

  seleccionarImagen(indice: number): void {
    this.imagenDetalleActiva = indice;
  }


  // Para productos normales
  seleccionarTalla(talla: TallaStockDTO): void {
    if (talla.disponible) {
      this.tallaSeleccionada = talla;
      console.log('Talla seleccionada:', talla.nombreTalla);
      this.cdr.detectChanges();
    }
  }
  // NUEVO: Para seleccionar talla de un componente específico del pack
  seleccionarTallaPack(indiceComponente: number, talla: TallaStockDTO): void {
    if (talla.disponible) {
      this.tallasPackSeleccionadas[indiceComponente] = talla;
      console.log(`Talla seleccionada para componente ${indiceComponente}:`, talla.nombreTalla);
      this.cdr.detectChanges();
    }
  }


  incrementarCantidad(): void {
    if (!this.producto) return;
    
    const maxStock = this.tallaSeleccionada?.stock || this.producto.stock;
    if (this.cantidad < maxStock) {
      this.cantidad++;
      console.log('Cantidad incrementada:', this.cantidad);
      this.cdr.detectChanges();
    }
  }

  decrementarCantidad(): void {
    if (this.cantidad > 1) {
      this.cantidad--;
      console.log('Cantidad decrementada:', this.cantidad);
      this.cdr.detectChanges();
    }
  }

  agregarAlCarrito(): void {
    if (!this.producto) return;

    if (this.producto.tallasDisponibles?.length && !this.tallaSeleccionada) {
      Swal.fire({
        icon: 'warning',
        title: 'Selecciona una talla',
        text: 'Debes elegir una talla antes de agregar al carrito',
        confirmButtonColor: '#601C1D',
      });
      return;
    }
    
    // NUEVA VALIDACIÓN PARA PACKS
    if (this.producto.esPack && this.producto.componentes) {
      const tallasCompletas = this.tallasPackSeleccionadas.every(t => t !== null);
      
      if (!tallasCompletas) {
        Swal.fire({
          icon: 'warning',
          title: 'Selecciona todas las tallas',
          text: 'Debes elegir una talla para cada componente del pack',
          confirmButtonColor: '#601C1D',
        });
        return;
      }
    }

     // Construir mensaje según tipo de producto
    let htmlContent = `<p><strong>${this.producto.nombre}</strong></p>`;
    
    if (this.producto.esPack && this.producto.componentes) {
      htmlContent += '<div style="text-align: left; margin-top: 10px;">';
      this.producto.componentes.forEach((componente, i) => {
        const talla = this.tallasPackSeleccionadas[i];
        htmlContent += `<p>• ${componente.nombreComponente}: Talla ${talla?.nombreTalla}</p>`;
      });
      htmlContent += '</div>';
    } else if (this.tallaSeleccionada) {
      htmlContent += `<p>Talla: ${this.tallaSeleccionada.nombreTalla}</p>`;
    }
    
    htmlContent += `<p>Cantidad: ${this.cantidad}</p>`;

    Swal.fire({
      icon: 'success',
      title: '¡Agregado al carrito!',
      html: htmlContent,
      confirmButtonColor: '#601C1D',
    });
  }

  get precioFinal(): number {
    if (!this.producto) return 0;
    return this.producto.precioDescuento ?? this.producto.precio;
  }

  get tieneDescuento(): boolean {
    if (!this.producto) return false;
    return !!this.producto.precioDescuento &&
           this.producto.precioDescuento < this.producto.precio;
  }

  get porcentajeDescuento(): number {
    if (!this.producto || !this.tieneDescuento) return 0;
    return Math.round(
      ((this.producto.precio - this.producto.precioDescuento!) /
        this.producto.precio) * 100
    );
  }

  get total(): number {
    return this.precioFinal * this.cantidad;
  }
}