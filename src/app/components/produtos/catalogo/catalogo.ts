import { Component, DoCheck, inject, OnInit } from '@angular/core';
import { ProdutoService } from '../../../services/produto-service';
import { Produto } from '../../../types/produto';
import {MatCardModule} from '@angular/material/card';
import {MatGridListModule} from '@angular/material/grid-list';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatDialog, MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import { RouterModule } from '@angular/router';
import { Dialog } from '../../dialog/dialog';
import { AuthService } from '../../../services/auth-service';

@Component({
  selector: 'app-catalogo',
  imports: [
    MatCardModule,
    MatGridListModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    RouterModule
],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss'
})
export class Catalogo implements OnInit, DoCheck {

  produtos: Produto[] = [];
  readonly dialog = inject(MatDialog);
  logado: boolean = false;

  constructor(
    private produtoService: ProdutoService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.listarProdutos();
  }

  ngDoCheck(): void {
    this.verificarSeTokenExiste();
  }

  listarProdutos() {
    this.produtoService.getProdutos().subscribe(produtos => {
      this.produtos = produtos;
    })
  }

  excluirProduto(id: string){
    this.produtoService.deleteProduto(id).subscribe(result => {
      this.listarProdutos();
    })
  }
  
  openDialog(enterAnimationDuration: string, exitAnimationDuration: string, idProduto: string): void {
    const dialogRef = this.dialog.open(Dialog, {
      width: '250px',
      enterAnimationDuration,
      exitAnimationDuration,
    });

    dialogRef.afterClosed().subscribe(result => {
      if(result === "ok"){
        this.excluirProduto(idProduto);
      }
    });

  }

  verificarSeTokenExiste(){
    let resultado = this.authService.obterToken();

    if(resultado == null || resultado == ""){
      this.logado = false;
    }else{
      this.logado = true;
    }
  }
}
