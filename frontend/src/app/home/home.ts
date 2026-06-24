import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ActividadService, Actividad } from '../services/actividad.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  actividades: Actividad[] = [];
  usuario: any = null;

  constructor(
    private actividadService: ActividadService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.usuario = JSON.parse(localStorage.getItem('usuario') || 'null');
    this.cargarActividades();
  }

  cargarActividades() {
    this.actividadService.listarActividades().subscribe({
      next: (data) => {
        this.actividades = [...data];
        console.log('Actividades cargadas:', this.actividades);
        this.cd.detectChanges();
      },
      error: (error) => {
        console.log('Error al cargar actividades:', error);
      }
    });
  }

  cerrarSesion() {
    localStorage.removeItem('usuario');
    this.usuario = null;
  }
}