import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { Registro } from './registro/registro';
import { Inscripcion } from './inscripcion/inscripcion';
import { AdminActividades } from './admin-actividades/admin-actividades';
import { AdminInscripciones } from './admin-inscripciones/admin-inscripciones';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  { path: 'inscripcion', component: Inscripcion },
  { path: 'admin-actividades', component: AdminActividades },  
  { path: 'admin-inscripciones', component: AdminInscripciones }
];