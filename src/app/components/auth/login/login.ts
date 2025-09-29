import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../services/auth-service';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../../types/usuario';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  usuario: Usuario = {
    id: '',
    username: '',
    email: '',
    password: ''
  }

  constructor(
    private authService: AuthService,
    private router: Router
  ){}

  login(){
    this.authService.login(this.usuario).subscribe((resultado: any) => {
      this.usuario = {
        id: '',
        username: '',
        email: '',
        password: ''
      }

      this.authService.salvarToken(resultado.token);

      this.router.navigate(['']);
    });
  }
}
