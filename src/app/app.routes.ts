import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ParaEmpresasComponent } from './pages/para-empresas/para-empresas.component';
import { LoginComponent } from './pages/login/login.component';
import { RegistroComponent } from './pages/registro/registro.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'para-empresas', component: ParaEmpresasComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: '**', redirectTo: '' }
];
