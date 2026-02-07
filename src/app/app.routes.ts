import { Routes } from '@angular/router';
import { HomeComponent } from './cliente/home/home.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { PerfilComponent } from './auth/perfil/perfil.component';
import { perfilResolver } from './core/resolvers/perfil.resolver';
import { AdminLayoutComponent } from './admin/shared/layout/admin-layout.component';


import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [

  // público
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegisterComponent },

  // cliente
  {
    path: 'cliente',
    canActivate: [authGuard],
    data: { role: 'COMPRADOR' },
    children: [
      { path: 'home', component: HomeComponent }
    ]
  },

  // perfil global (cliente o admin)
  {
    path: 'perfil',
    component: PerfilComponent,
    canActivate: [authGuard],
    resolve: { perfil: perfilResolver }
  },

  // admin con layout
{
  path: 'admin',
  component: AdminLayoutComponent,
  canActivate: [authGuard],
  data: { role: 'ADMINISTRADOR' },
  children: [
    { path: 'dashboard', component: DashboardComponent },
    { path: 'perfil', component: PerfilComponent, resolve: { perfil: perfilResolver } },
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
  ]
},

  // fallback
  { path: '**', redirectTo: 'home' }
];
