import { Component, OnInit } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { Produto } from '../../../types/produto';
import { ProdutoService } from '../../../services/produto-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-formulario',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.scss'
})
export class Formulario implements OnInit {
  produto: Produto = {
    id: '',
    title: '',
    genre: '',
    platform: '',
    imageLink: '',
    price: 0,
    description: '',
    availableInStock: 0
  }

  constructor(
    private produtoService: ProdutoService, 
    private router: Router,
    private route: ActivatedRoute
  ){}

  ngOnInit(): void {
    this.produto.id = this.route.snapshot.paramMap.get('id')!;

    if(this.produto.id !== ""){
      this.buscaProdutoPorId();
    }
  }

  cadastrarProduto(){
    this.produtoService.postProduto(this.produto).subscribe(result => {
      this.produto = {
        id: '',
        title: '',
        genre: '',
        platform: '',
        imageLink: '',
        price: 0,
        description: '',
        availableInStock: 0
      }

      this.router.navigate(['/']);
    })
  }

  editarProduto(){
    this.produtoService.updateProduto(this.produto).subscribe(result => {
      this.produto = {
        id: '',
        title: '',
        genre: '',
        platform: '',
        imageLink: '',
        price: 0,
        description: '',
        availableInStock: 0
      }

      this.router.navigate(['/']);
    })
  }

  buscaProdutoPorId(){
    this.produtoService.getById(this.produto.id).subscribe(result => {
      this.produto = result;
    })
  }
}
