import { Injectable } from '@angular/core';
import { Router, UrlTree } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../service/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthorGuard {

  constructor(private authService: AuthService, private router: Router, private toastr: ToastrService) { }

  canActivate(): boolean | UrlTree {
    return this.checkAuthorAccess(true);
  }

  canMatch(): boolean | UrlTree {
    return this.checkAuthorAccess(false);
  }

  private checkAuthorAccess(showToast: boolean): boolean | UrlTree {
    if (this.authService.isLoggedIn() && (this.authService.getUserRole() === 'Author' || this.authService.getUserRole() === 'Admin')) {
      return true;
    }

    if (showToast) {
      this.toastr.error('No tiene permiso para acceder a esta seccion.', 'Error 🥺', { positionClass: 'toast-bottom-right' });
    }

    return this.router.parseUrl('');
  }
}
