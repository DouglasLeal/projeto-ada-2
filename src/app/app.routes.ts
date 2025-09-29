import { Routes } from '@angular/router';
import { Catalogo } from './components/produtos/catalogo/catalogo';
import {Cadastro} from './components/auth/cadastro/cadastro';
import { Login } from './components/auth/login/login';
import { Formulario } from './components/produtos/formulario/formulario';

export const routes: Routes = [
    { path: '', redirectTo: '/catalogo', pathMatch: 'full' },
    { path: 'catalogo', component: Catalogo},
    { path: 'produto/novo', component: Formulario},
    { path: 'produto/editar/:id', component: Formulario},
    { path: 'usuario/cadastro', component: Cadastro},
    { path: 'usuario/login', component: Login},
];
