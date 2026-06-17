import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ActividadService, Actividad } from '../services/actividad.service';

@Component({
  selector: 'app-admin-actividades',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin-actividades.html',
  styleUrl: './admin-actividades.css',
})
export class AdminActividades implements OnInit {
  actividades: Actividad[] = [];

  nuevaActividad: Actividad = {
    nombre: '',
    fecha: '',
    hora: '',
    cupos: 0
  };

  editando = false;
  indiceEditando: number | null = null;
  mensaje = '';

  constructor(private actividadService: ActividadService) {}

  ngOnInit() {
    this.cargarActividades();
  }

  cargarActividades() {
    this.actividadService.listarActividades().subscribe({
      next: (data) => {
        this.actividades = data;
      },
      error: () => {
        this.mensaje = 'Error al cargar actividades.';
      }
    });
  }

  agregarActividad() {
    if (!this.nuevaActividad.nombre || !this.nuevaActividad.fecha || !this.nuevaActividad.hora) {
      this.mensaje = 'Completa todos los campos.';
      return;
    }

    if (this.editando && this.nuevaActividad.id) {
      this.actividadService.actualizarActividad(this.nuevaActividad.id, this.nuevaActividad).subscribe({
        next: () => {
          this.mensaje = 'Actividad actualizada correctamente.';
          this.cancelarEdicion();
          this.cargarActividades();
        },
        error: () => {
          this.mensaje = 'Error al actualizar actividad.';
        }
      });
    } else {
      this.actividadService.crearActividad(this.nuevaActividad).subscribe({
        next: () => {
          this.mensaje = 'Actividad agregada correctamente.';
          this.limpiarFormulario();
          this.cargarActividades();
        },
        error: () => {
          this.mensaje = 'Error al agregar actividad.';
        }
      });
    }
  }

  editarActividad(actividad: Actividad) {
    this.nuevaActividad = { ...actividad };
    this.editando = true;
  }

  eliminarActividad(id: number | undefined) {
    if (!id) return;

    this.actividadService.eliminarActividad(id).subscribe({
      next: () => {
        this.mensaje = 'Actividad eliminada correctamente.';
        this.cargarActividades();
      },
      error: () => {
        this.mensaje = 'Error al eliminar actividad.';
      }
    });
  }

  cancelarEdicion() {
    this.editando = false;
    this.limpiarFormulario();
  }

  limpiarFormulario() {
    this.nuevaActividad = {
      nombre: '',
      fecha: '',
      hora: '',
      cupos: 0
    };
  }
}