import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router, UrlTree } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../service/auth.service';

@Injectable({
  providedIn: 'root'
})
export class EditUserGuard {

  constructor(private authService: AuthService, private router: Router, private toastr: ToastrService) { }

  canActivate(route: ActivatedRouteSnapshot): boolean | UrlTree {
    return this.checkEditUserAccess(route, true);
  }

  canMatch(route: ActivatedRouteSnapshot): boolean | UrlTree {
    return this.checkEditUserAccess(route, false);
  }

  private checkEditUserAccess(route: ActivatedRouteSnapshot, showToast: boolean): boolean | UrlTree {
    const id = route?.paramMap?.get('id');
    if (this.authService.isLoggedIn() &&
      (this.authService.getUserRole() === 'Admin' || String(this.authService.getUserId()) === String(id))) {
      return true;
    }

    if (showToast) {
      this.toastr.error('No tiene permiso para acceder a esta seccion.', 'Error 🥺', { positionClass: 'toast-bottom-right' });
    }

    return this.router.parseUrl('');
  }
}
