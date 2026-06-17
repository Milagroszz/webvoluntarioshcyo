import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UsuarioRegistro {
  nombres: string;
  apellidos: string;
  correo: string;
  telefono: string;
  tipo_apoyo: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private apiUrl = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) {}

  registrarUsuario(usuario: UsuarioRegistro): Observable<any> {
    return this.http.post(`${this.apiUrl}/usuarios`, usuario);
  }
  loginUsuario(correo: string, password: string): Observable<any> {
  return this.http.post(`${this.apiUrl}/login`, { correo, password });
  }
}