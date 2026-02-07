import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../core/services/auth.service';
import { environment } from '../../../environments/environment';
import { FooterComponent } from '../../shared/footer/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FooterComponent],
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

  usuario: any; // Perfil del usuario logueado

  constructor(
    private cdr: ChangeDetectorRef,
    private http: HttpClient,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    // Carousel automático
    this.intervalId = window.setInterval(() => {
      this.index = (this.index + 1) % this.banners.length;
      this.cdr.detectChanges(); // Actualiza el DOM
    }, 3000);

    // Obtener perfil del usuario logueado
    this.http.get(`${environment.apiUrl}/usuario/perfil`).subscribe({
      next: (data) => this.usuario = data,
      error: (err) => console.error('No se pudo obtener perfil', err)
    });
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  info = [
    { icon: 'assets/img/menu/nav1.png', number: '11K+', text: 'Clientes satisfechos' },
    { icon: 'assets/img/menu/nav2.png', number: '24-48h', text: 'Entrega rápida' },
    { icon: 'assets/img/menu/nav3.png', number: '100%', text: 'Garantía de calidad' },
    { icon: 'assets/img/menu/nav4.png', number: '4.9/5', text: 'Valoración promedio' }
  ];

  categories = [
    { name: 'Polos', image: 'assets/img/menu/poloindex2.jpg' },
    { name: 'Hoodies', image: 'assets/img/menu/hoddiIndex03.jpg' },
    { name: 'Pantalones', image: 'assets/img/menu/BaggyIndex2.png' },
    { name: 'Packs', image: 'assets/img/menu/packeteindex04.jpg' }
  ];

  products = [
    { image: 'assets/img/menu/packeteindex05.jpg.png', name: 'Pack: Hoodie RJ+Buzo Oversize+Prenda de regalo', price: 'S/ 100.00' },
    { image: 'assets/img/menu/packeteindex06.png', name: 'Pack Urbano Premium', price: 'S/ 120.00' },
    { image: 'assets/img/menu/packeteindex07.png', name: 'Pack Streetwear', price: 'S/ 95.00' }
  ];

  packs = [
    {
      step: 'assets/img/menu/UNOindex.png',
      title: 'RECIBE REGALO',
      text: 'Prenda de regalo en packs seleccionados.',
      image: 'assets/img/menu/poloindex2.jpg',
      buttonText: 'VER POLOS'
    },
    {
      step: 'assets/img/menu/DOSindex.png',
      title: 'ELIGE TU ESTILO',
      text: 'Combina a tu gusto.',
      image: 'assets/img/menu/BaggyIndex3.jpg',
      buttonText: 'VER PANTALONES'
    },
    {
      step: 'assets/img/menu/TRESindex.png',
      title: 'COMPRA FÁCIL',
      text: 'Pago rápido y seguro.',
      image: 'assets/img/menu/packeteindex09.jpg',
      buttonText: 'VER PACK'
    }
  ];
}
