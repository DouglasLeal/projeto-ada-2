import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Usuario } from '../types/usuario';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private url: string = 'http://localhost:3000';

  constructor(private http: HttpClient){}

  cadastrarUsuario(usuario: Usuario){
    return this.http.post(`${this.url}/users`, usuario);
  }

  login(usuario: Usuario){
    return this.http.post(`${this.url}/login`, usuario);
  }


  salvarToken(token: string){
    sessionStorage.setItem("token", token);
  }

  obterToken(){
    return sessionStorage.getItem("token");
  }

  excluirToken(){
    return sessionStorage.removeItem("token");
  }
}
