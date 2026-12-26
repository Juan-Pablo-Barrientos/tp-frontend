import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { environment } from 'src/environments/environment';

import { AuthService, JWT_TOKEN_KEY } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

describe('AuthService restoreLoggedUser', () => {
  const b64url = (value: unknown) =>
    btoa(JSON.stringify(value)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const makeToken = (payload: unknown) =>
    `${b64url({ alg: 'none', typ: 'JWT' })}.${b64url(payload)}.sig`;

  let http: { get: jasmine.Spy };
  let router: { url: string; navigate: jasmine.Spy };
  let authService: AuthService;

  beforeEach(() => {
    localStorage.removeItem(JWT_TOKEN_KEY);
    http = { get: jasmine.createSpy('get').and.returnValue(of({ data: { id: 7, id_user: 7, username: 'mock' } })) };
    router = { url: '/', navigate: jasmine.createSpy('navigate') };
    authService = new AuthService(http as any, router as any);
  });

  afterEach(() => localStorage.removeItem(JWT_TOKEN_KEY));

  it('sin token no llama http.get ni router.navigate', () => {
    authService.restoreLoggedUser();
    expect(http.get).not.toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('con token vencido limpia localStorage y navega', () => {
    const exp = Math.floor(Date.now() / 1000) - 3600;
    localStorage.setItem(JWT_TOKEN_KEY, makeToken({ id_user: 7, exp }));
    authService.restoreLoggedUser();
    expect(localStorage.getItem(JWT_TOKEN_KEY)).toBeNull();
    expect(http.get).not.toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });

  it('con token valido pide el usuario y setea loggedUser', () => {
    const exp = Math.floor(Date.now() / 1000) + 3600;
    localStorage.setItem(JWT_TOKEN_KEY, makeToken({ id_user: 7, exp }));
    authService.restoreLoggedUser();
    expect(http.get).toHaveBeenCalledWith(`${environment.apiUrl}users/7`);
    expect(authService.loggedUser).toEqual({ id: 7, id_user: 7, username: 'mock' });
    expect(router.navigate).not.toHaveBeenCalled();
  });
});
