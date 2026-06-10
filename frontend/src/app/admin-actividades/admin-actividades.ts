import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-actividades',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin-actividades.html',
  styleUrl: './admin-actividades.css',
})
export class AdminActividades {
  actividades = [
    {
      nombre: 'Jornada de rescate callejero',
      fecha: '15 Jun 2026',
      hora: '8:00 am',
      cupos: 8
    }
  ];

  nuevaActividad = {
    nombre: '',
    fecha: '',
    hora: '',
    cupos: 0
  };

  editando = false;
  indiceEditando: number | null = null;

  agregarActividad() {
    if (!this.nuevaActividad.nombre || !this.nuevaActividad.fecha || !this.nuevaActividad.hora) {
      return;
    }

    if (this.editando && this.indiceEditando !== null) {
      this.actividades[this.indiceEditando] = { ...this.nuevaActividad };
      this.editando = false;
      this.indiceEditando = null;
    } else {
      this.actividades.push({ ...this.nuevaActividad });
    }

    this.nuevaActividad = {
      nombre: '',
      fecha: '',
      hora: '',
      cupos: 0
    };
  }

  editarActividad(index: number) {
    this.nuevaActividad = { ...this.actividades[index] };
    this.editando = true;
    this.indiceEditando = index;
  }

  eliminarActividad(index: number) {
    this.actividades.splice(index, 1);
  }
}