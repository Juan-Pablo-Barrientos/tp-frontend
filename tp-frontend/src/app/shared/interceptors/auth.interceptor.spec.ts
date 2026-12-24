import { HttpRequest } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { EMPTY } from 'rxjs';
import { JWT_TOKEN_KEY } from 'src/app/auth/service/auth.service';
import { environment } from 'src/environments/environment';

import { AuthInterceptor } from './auth.interceptor';

describe('AuthInterceptor', () => {
  let interceptor: AuthInterceptor;
  let forwarded: HttpRequest<unknown> | undefined;
  let calls: number;
  const next = { handle: (req: HttpRequest<unknown>) => { calls++; forwarded = req; return EMPTY; } };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AuthInterceptor]
    });
    interceptor = TestBed.inject(AuthInterceptor);
    localStorage.removeItem(JWT_TOKEN_KEY);
    forwarded = undefined;
    calls = 0;
  });

  afterEach(() => localStorage.removeItem(JWT_TOKEN_KEY));

  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });

  it('adjunta el Bearer a pedidos a la API cuando hay token', () => {
    localStorage.setItem(JWT_TOKEN_KEY, 'abc123');
    interceptor.intercept(new HttpRequest('GET', environment.apiUrl + 'posts'), next as any).subscribe();
    expect(forwarded?.headers.get('Authorization')).toBe('Bearer abc123');
  });

  it('sin token no envia pedidos protegidos a la API', () => {
    interceptor.intercept(new HttpRequest('GET', environment.apiUrl + 'posts'), next as any).subscribe();
    expect(calls).toBe(0);
  });

  it('sin token deja pasar login y registro', () => {
    interceptor.intercept(new HttpRequest('POST', environment.apiUrl + 'users/login', {}), next as any).subscribe();
    expect(calls).toBe(1);
    expect((forwarded as HttpRequest<unknown> | undefined)?.url).toBe(environment.apiUrl + 'users/login');
    interceptor.intercept(new HttpRequest('POST', environment.apiUrl + 'users', {}), next as any).subscribe();
    expect(calls).toBe(2);
    expect((forwarded as HttpRequest<unknown> | undefined)?.url).toBe(environment.apiUrl + 'users');
  });

  it('no filtra el token a URLs externas', () => {
    localStorage.setItem(JWT_TOKEN_KEY, 'abc123');
    interceptor.intercept(new HttpRequest('GET', 'https://api.bluelytics.com.ar/v2/latest'), next as any).subscribe();
    expect(forwarded?.headers.has('Authorization')).toBeFalse();
  });

  it('sin token no envia POST protegidos a la API', () => {
    interceptor.intercept(new HttpRequest('POST', environment.apiUrl + 'posts', {}), next as any).subscribe();
    expect(calls).toBe(0);
  });

  it('sin token no deja pasar users/loginx', () => {
    interceptor.intercept(new HttpRequest('POST', environment.apiUrl + 'users/loginx', {}), next as any).subscribe();
    expect(calls).toBe(0);
  });

  it('sin token deja pasar URLs externas sin header Authorization', () => {
    interceptor.intercept(new HttpRequest('GET', 'https://api.bluelytics.com.ar/v2/latest'), next as any).subscribe();
    expect(calls).toBe(1);
    expect(forwarded?.headers.has('Authorization')).toBeFalse();
  });
});
