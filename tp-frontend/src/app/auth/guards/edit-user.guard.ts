import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router, UrlTree } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../service/auth.service';

@Injectable({
  providedIn: 'root'
})
export class EditUserGuard {

  constructor(private authService: AuthService, private router: Router, private toastr: ToastrService) { }

  // Sin canMatch: ese hook recibe la config de ruta (sin paramMap), no el
  // snapshot; el id solo está disponible en canActivate.
  canActivate(route: ActivatedRouteSnapshot): boolean | UrlTree {
    const id = route?.paramMap?.get('id');
    if (this.authService.isLoggedIn() &&
      (this.authService.getUserRole() === 'Admin' || String(this.authService.getUserId()) === String(id))) {
      return true;
    }

    this.toastr.error('No tiene permiso para acceder a esta seccion.', 'Error 🥺', { positionClass: 'toast-bottom-right' });
    return this.router.parseUrl('');
  }
}
