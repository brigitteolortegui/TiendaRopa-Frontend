import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route) => {

  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.isLogged()) {
    router.navigate(['/login']);
    return false;
  }

  const rolRequerido = route.data?.['role'];
  const rolUsuario = auth.getRol();

  if (rolRequerido && rolUsuario !== rolRequerido) {
    router.navigate(['/home']);
    return false;
  }

  return true;
};
