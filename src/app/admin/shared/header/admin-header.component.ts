import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-admin-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-header.component.html',
  styleUrls: ['./admin-header.component.css']
})
export class AdminHeaderComponent {

  menuOpen = false; // controla el dropdown del perfil

  constructor(private auth: AuthService) {}

  toggleMenu() {
    this.menuOpen = !this.menuOpen; // abrir/cerrar dropdown
  }

  logout() {
    this.auth.logout(); // cerrar sesión
  }
}
