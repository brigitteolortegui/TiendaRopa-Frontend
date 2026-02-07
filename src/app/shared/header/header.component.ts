import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {

  isLogged = false;
  rol: string | null = null;

  constructor(private auth: AuthService) {
    this.isLogged = this.auth.isLogged();
    this.rol = this.auth.getRol();
  }

  logout() {
    this.auth.logout();
  }
}
