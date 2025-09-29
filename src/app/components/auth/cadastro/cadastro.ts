import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../services/auth-service';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../../types/usuario';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, FormsModule],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss'
})
export class Cadastro {
  usuario: Usuario = {
    id: '',
    username: '',
    email: '',
    password: ''
  }

  constructor(private authService: AuthService, private router: Router) { }

  cadastrar() {
    this.authService.cadastrarUsuario(this.usuario).subscribe(result => {
      this.usuario = {
        id: '',
        username: '',
        email: '',
        password: ''
      }
    });

    this.router.navigate(['/usuario/login']);
  }
}
