import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private api = environment.apiUrl;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  // 🔐 LOGIN
  login(email: string, password: string) {
    return this.http.post<any>(`${this.api}/auth/login`, { email, password });
  }

  // 📝 REGISTRO
  register(data: any) {
    return this.http.post(`${this.api}/auth/registro`, data);
  }

  // 💾 GUARDAR SESIÓN
  saveSession(token: string, rol: string) {
    localStorage.setItem('token', token);
    localStorage.setItem('rol', rol);
  }

  // 🔑 TOKEN
  getToken() {
    return localStorage.getItem('token');
  }

  getRol() {
    return localStorage.getItem('rol');
  }

  isLogged(): boolean {
    return !!this.getToken();
  }

  // 👤 PERFIL DEL USUARIO (ESTO FALTABA)
  getPerfil() {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.getToken()}`
    });

    return this.http.get(`${this.api}/usuario/perfil`, { headers });
  }

  // 🚪 LOGOUT
  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
