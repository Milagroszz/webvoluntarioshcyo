import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { InscripcionService, InscripcionRegistro } from '../services/inscripcion.service';

@Component({
  selector: 'app-admin-inscripciones',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-inscripciones.html',
  styleUrl: './admin-inscripciones.css',
})
export class AdminInscripciones implements OnInit {
  inscripciones: InscripcionRegistro[] = [];

  constructor(
    private inscripcionService: InscripcionService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.inscripcionService.listarInscripciones().subscribe({
      next: (data) => {
        this.inscripciones = [...data];
        console.log('Inscripciones cargadas:', this.inscripciones);
        this.cd.detectChanges();
      },
      error: (error) => {
        console.log('Error al cargar inscripciones:', error);
      }
    });
  }
  eliminarInscripcion(id: number) {
  if (!confirm('¿Deseas eliminar esta inscripción?')) {
    return;
  }

  this.inscripcionService.eliminarInscripcion(id).subscribe({
    next: () => {
      this.inscripciones = this.inscripciones.filter(i => i.id !== id);
      this.cd.detectChanges();
    },
    error: (error) => {
      console.log('Error al eliminar inscripción:', error);
    }
  });
}
}