import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { environment } from 'src/environments/environment';
import { jwtDecode } from 'jwt-decode';

export const JWT_TOKEN_KEY = 'JWT_TOKEN';

export interface JwtPayload {
  id_user?: number;
  role?: string;
  exp?: number;
}

export interface LoggedUser {
  id: number;
  username: string;
  role?: string;
  rol?: number;
  jwt?: string;
  [key: string]: unknown;
}

interface LoginResponse {
  data: LoggedUser;
}

interface UserResponse {
  data: LoggedUser;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly JWT_TOKEN = JWT_TOKEN_KEY;
  private readonly REFRESH_TOKEN = 'REFRESH_TOKEN';
  private loggedUserName!: string | null;
  private loggedUserRole!: number | null;
  private loggedUserId!: number | null;
  public loggedUser: LoggedUser | null | undefined;
  private sessionGeneration = 0;

  constructor(private http: HttpClient, private router: Router) { }

  login(user: { username: string, password: string }): Observable<boolean> {
    return this.http.post<LoginResponse>(`${environment.apiUrl}users/login`, user)
      .pipe(tap((data) => {
        if (!data?.data?.jwt) { throw new Error('Login response without jwt'); }
        this.loggedUser = data.data;
        this.doLoginUser(user.username, data.data.jwt);
      }),
        map(() => true),
        catchError(() => {
          return of(false);
        }));
  }

  restoreLoggedUser() {
    const token = this.getJwtToken();
    const decoded = token ? this.getDecodedAccessToken(token) : null;
    if (decoded?.id_user && !this.tokenExpired(decoded)) {
      this.loggedUserId = decoded.id_user
      const generation = this.sessionGeneration;
      const isCurrentRestore = () => generation === this.sessionGeneration && this.getJwtToken() === token;
      this.http.get<UserResponse>(`${environment.apiUrl}users/` + this.loggedUserId).subscribe({
        next: (response) => {
          if (isCurrentRestore()) { this.loggedUser = response.data; }
        },
        error: () => {
          if (isCurrentRestore()) { this.logout(); }
        }
      })
    } else if (token) {
      this.logout();
    }
  }


  getDecodedAccessToken(token: string): JwtPayload | null {
    try {
      return jwtDecode<JwtPayload>(token);
    } catch {
      return null;
    }
  }

  private tokenExpired(decoded: JwtPayload | null): boolean {
    if (!decoded) { return true; }
    if (decoded.exp === undefined) { return false; }
    return !Number.isFinite(decoded.exp) || decoded.exp * 1000 <= Date.now();
  }

  getUserRole(): string | null | undefined {
    const token = this.getJwtToken();
    const role = token ? this.getDecodedAccessToken(token)?.role : null;
    return role;
  }

  getUserId(): number | null | undefined {
    const token = this.getJwtToken();
    const id_user = token ? this.getDecodedAccessToken(token)?.id_user : null;
    return id_user;
  }

  logout() {
    this.doLogoutUser();
    if (this.router.url !== '/login') { this.router.navigate(['/']); }
    this.loggedUser = null
  }

  isLoggedIn() {
    const token = this.getJwtToken();
    return !!token && !this.tokenExpired(this.getDecodedAccessToken(token));
  }

  isLoggedInAdmin(): boolean {
    if (this.loggedUser?.rol === 1) { return true }
    else { return false };
  }
  getJwtToken() {
    return localStorage.getItem(this.JWT_TOKEN);
  }
  getLoggedUser() {
    return this.loggedUser;
  }
  private doLoginUser(username: string, jwt: string) {
    this.sessionGeneration++;
    this.loggedUserName = username;
    this.storeJwtToken(jwt);
  }

  private doLogoutUser() {
    this.sessionGeneration++;
    this.loggedUserName = null;
    this.loggedUserRole = null;
    this.removeTokens();
  }

  private storeJwtToken(jwt: string) {
    localStorage.setItem(this.JWT_TOKEN, jwt);
  }

  private removeTokens() {
    localStorage.removeItem(this.JWT_TOKEN);
    localStorage.removeItem(this.REFRESH_TOKEN);
  }



}
