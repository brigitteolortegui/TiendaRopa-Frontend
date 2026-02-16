import { Routes } from '@angular/router';
import { HomeComponent } from './cliente/home/home.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { PerfilComponent } from './auth/perfil/perfil.component';
import { perfilResolver } from './core/resolvers/perfil.resolver';
import { AdminLayoutComponent } from './admin/shared/layout/admin-layout.component';
import { ProductoComponent } from './cliente/producto/producto.component';
import { ProductoDetalleComponent } from './cliente/producto-detalle/producto-detalle.component';

import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // ========== RUTAS PÚBLICAS ==========
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegisterComponent },

  // ========== RUTAS DE CLIENTE ==========
  {
    path: 'cliente',
    // canActivate: [authGuard], // ← Descomenta cuando quieras proteger
    data: { role: 'COMPRADOR' },
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent },

      // ✅ NUEVAS RUTAS DE PRODUCTOS
      { path: 'producto', component: ProductoComponent },
      { path: 'producto/:id', component: ProductoDetalleComponent },
    ],
  },

  // ========== PERFIL GLOBAL (cliente o admin) ==========
  {
    path: 'perfil',
    component: PerfilComponent,
    // canActivate: [authGuard],
    resolve: { perfil: perfilResolver },
  },

  // ========== PRODUCTO (RUTA LEGACY - mantener por compatibilidad) ==========
  {
    path: 'producto',
    // canActivate: [authGuard],
    loadComponent: () =>
      import('./cliente/producto/producto.component').then((m) => m.ProductoComponent),
  },

  // ========== PRODUCTO DETALLE (RUTA LEGACY) ==========
  {
    path: 'producto-detalle/:id',
    // canActivate: [authGuard],
    loadComponent: () =>
      import('./cliente/producto-detalle/producto-detalle.component').then(
        (m) => m.ProductoDetalleComponent,
      ),
  },

  // ========== ADMIN CON LAYOUT ==========
  {
    path: 'admin',
    component: AdminLayoutComponent,
    // canActivate: [authGuard],
    data: { role: 'ADMINISTRADOR' },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'perfil', component: PerfilComponent, resolve: { perfil: perfilResolver } },
    ],
  },

  // ========== FALLBACK ==========
  { path: '**', redirectTo: 'home' },
];
