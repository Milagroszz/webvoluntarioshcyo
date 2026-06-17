import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Actividad {
  id?: number;
  nombre: string;
  fecha: string;
  hora: string;
  cupos: number;
}

@Injectable({
  providedIn: 'root'
})
export class ActividadService {
  private apiUrl = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) {}

  listarActividades(): Observable<Actividad[]> {
    return this.http.get<Actividad[]>(`${this.apiUrl}/actividades`);
  }

  crearActividad(actividad: Actividad): Observable<Actividad> {
    return this.http.post<Actividad>(`${this.apiUrl}/actividades`, actividad);
  }

  actualizarActividad(id: number, actividad: Actividad): Observable<Actividad> {
    return this.http.put<Actividad>(`${this.apiUrl}/actividades/${id}`, actividad);
  }

  eliminarActividad(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/actividades/${id}`);
  }
}