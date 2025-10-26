import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserInterface } from '../../features/auth/models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  URL_API = "http://localhost:4444/api/auth";

  // usuario seleccionado (opcional)
  selectedUser: UserInterface = {
    email: '',
    password: ''
  };

  constructor(private http: HttpClient) {}

  // iniciar sesión
  login(user: UserInterface) {
    return this.http.post<{ token: string }>(`${this.URL_API}/login`, user);
  }

  // registrar usuario
  register(user: UserInterface) {
    return this.http.post<{token: string}>(`${this.URL_API}/register`, user);
  }

  // guardar token
  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  // obtener token
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // cerrar sesión
  logout() {
    localStorage.removeItem('token');
    sessionStorage.clear();
  }

  isAuthenticated(): boolean {
  return !!localStorage.getItem('token');
}

}
