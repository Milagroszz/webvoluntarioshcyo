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

  constructor(private inscripcionService: InscripcionService) {}

  enviarInscripcion() {
    this.inscripcionService.crearInscripcion(this.inscripcion).subscribe({
      next: () => {
        this.esError = false;
        this.mensajeRespuesta = 'Inscripción enviada correctamente.';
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
      }
    });
  }
}