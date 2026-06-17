import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../services/usuario.service';


@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  usuario = {
    nombres: '',
    apellidos: '',
    correo: '',
    telefono: '',
    tipo_apoyo: '',
    password: ''
  };

  mensaje = '';

  constructor(private usuarioService: UsuarioService) {}

  registrar() {
    this.usuarioService.registrarUsuario(this.usuario).subscribe({
      next: () => {
        this.mensaje = 'Registro exitoso. Ya puedes iniciar sesión.';
        this.usuario = {
          nombres: '',
          apellidos: '',
          correo: '',
          telefono: '',
          tipo_apoyo: '',
          password: ''
        };
      },
      error: () => {
        this.mensaje = 'Ocurrió un error al registrar el usuario.';
      }
    });
  }
}