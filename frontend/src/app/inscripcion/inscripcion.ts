import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { InscripcionService } from '../services/inscripcion.service';

@Component({
  selector: 'app-inscripcion',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './inscripcion.html',
  styleUrl: './inscripcion.css',
})
export class Inscripcion {
  inscripcion = {
    nombre_completo: '',
    telefono: '',
    actividad: '',
    disponibilidad: '',
    mensaje: ''
  };

  mensajeRespuesta = '';
  esError = false;
  enviando = false;

  constructor(private inscripcionService: InscripcionService) {}

  enviarInscripcion() {
    if (this.enviando) return;

    if (
      !this.inscripcion.nombre_completo ||
      !this.inscripcion.telefono ||
      !this.inscripcion.actividad ||
      !this.inscripcion.disponibilidad
    ) {
      this.esError = true;
      this.mensajeRespuesta = 'Completa todos los campos obligatorios.';
      return;
    }

    this.enviando = true;

    this.inscripcionService.crearInscripcion(this.inscripcion).subscribe({
      next: () => {
  this.esError = false;
  this.mensajeRespuesta = '✅ Inscripción registrada correctamente.';

  this.inscripcion = {
    nombre_completo: '',
    telefono: '',
    actividad: '',
    disponibilidad: '',
    mensaje: ''
  };
},
      error: () => {
        this.esError = true;
        this.mensajeRespuesta = 'Ocurrió un error al enviar la inscripción.';
        this.enviando = false;
      }
    });
  }
}