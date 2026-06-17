import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../services/usuario.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  correo = '';
  password = '';
  mensaje = '';

  constructor(private usuarioService: UsuarioService, private router: Router) {}

  ingresar() {
  this.usuarioService.loginUsuario(this.correo, this.password).subscribe({
    next: (usuario) => {
  localStorage.setItem('usuario', JSON.stringify(usuario));
  this.router.navigate(['/']);
},
    error: () => {
      this.mensaje = 'Correo o contraseña incorrectos.';
    }
  });
  }
}