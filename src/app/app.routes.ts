import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: '/catalogo', pathMatch: 'full' },
    {path: 'catalogo', loadComponent: () => import('./components/produtos/catalogo/catalogo').then(c => c.Catalogo)},
    {path: 'produto/novo', loadComponent: () => import('./components/produtos/formulario/formulario').then(c => c.Formulario)},
    {path: 'produto/editar/:id', loadComponent: () => import('./components/produtos/formulario/formulario').then(c => c.Formulario)},
    {path: 'usuario/cadastro', loadComponent: () => import('./components/auth/cadastro/cadastro').then(c => c.Cadastro)},
    {path: 'usuario/login', loadComponent: () => import('./components/auth/login/login').then(c => c.Login)},
];
