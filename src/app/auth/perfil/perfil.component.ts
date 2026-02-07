import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { FooterComponent } from '../../shared/footer/footer.component';


@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule,FooterComponent ],
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent implements OnInit {

  perfil: any;
  inicial = '';

  constructor(
    private route: ActivatedRoute,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.perfil = this.route.snapshot.data['perfil'];
    this.inicial = this.perfil.nombre.charAt(0).toUpperCase();
  }

  logout() {
    this.auth.logout();
  }
}
