import { Component, DoCheck } from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth-service';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatButtonModule, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header implements DoCheck {

  logado: boolean = false;

  constructor(private authService: AuthService){}

  ngDoCheck(): void {
    this.verificarSeTokenExiste();
  }

  verificarSeTokenExiste(){
    let resultado = this.authService.obterToken();

    if(resultado == null || resultado == ""){
      this.logado = false;
    }else{
      this.logado = true;
    }
  }

  logout(){
    this.authService.excluirToken();
  }
}
