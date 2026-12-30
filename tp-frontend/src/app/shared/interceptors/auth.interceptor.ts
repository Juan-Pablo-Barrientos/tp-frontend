import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { EMPTY, Observable } from 'rxjs';
import { JWT_TOKEN_KEY } from 'src/app/auth/service/auth.service';
import { environment } from 'src/environments/environment';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (!request.url.startsWith(environment.apiUrl)) {
      return next.handle(request);
    }
    const token = localStorage.getItem(JWT_TOKEN_KEY);
    if (token) {
      return next.handle(request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
    }
    const url = request.url.replace(/\/$/, '');
    const baseUrl = environment.apiUrl.replace(/\/$/, '');
    const path = url.slice(baseUrl.length);
    const esPublico = (request.method === 'POST' &&
      (url === baseUrl + '/users/login' || url === baseUrl + '/users')) ||
      (request.method === 'GET' && /^\/posts\/\d+\/autor$/.test(path)) ||
      (request.method === 'POST' && /^\/posts\/\d+\/view$/.test(path)) ||
      (request.method === 'GET' && /^\/users\/\d+(\/posts)?$/.test(path)) ||
      (request.method === 'GET' && /^\/weather\//.test(path));
    return esPublico ? next.handle(request) : EMPTY;
  }
}
