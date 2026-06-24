import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface InscripcionRegistro {
  id?: number;
  nombre_completo: string;
  telefono: string;
  actividad: string;
  disponibilidad: string;
  mensaje: string;
}

@Injectable({
  providedIn: 'root'
})
export class InscripcionService {
  private apiUrl = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) {}

  crearInscripcion(inscripcion: InscripcionRegistro): Observable<any> {
    return this.http.post(`${this.apiUrl}/inscripciones`, inscripcion);
  }
  eliminarInscripcion(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/inscripciones/${id}`);
}

  listarInscripciones(): Observable<InscripcionRegistro[]> {
    return this.http.get<InscripcionRegistro[]>(`${this.apiUrl}/inscripciones`);
  }
}
