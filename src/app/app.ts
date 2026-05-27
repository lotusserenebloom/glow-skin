import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class AppComponent implements OnInit {

  pagina: string = 'home';

  busca: string = '';

  nome: string = '';

  email: string = '';

  senha: string = '';

  carrinho: any[] = [];

  produtos: any[] = [];

  loading: boolean = false;

  erro: string = '';

  constructor(private http: HttpClient){}

  ngOnInit(){

    this.buscarProdutos();

  }

  buscarProdutos(){

    this.loading = true;

    this.http.get('http://localhost:3000/produtos')
      .subscribe({
        next: (dados:any) => {

          this.produtos = dados;

          this.loading = false;

        },

        error: () => {

          this.erro = 'Erro ao carregar produtos';

          this.loading = false;

        }
      });

  }

  adicionarProdutoAPI(){

    const novoProduto = {

      nome: 'Novo Produto',

      preco: 50,

      imagem: 'produto.png'

    };

    this.http.post(
      'http://localhost:3000/produtos',
      novoProduto
    ).subscribe({

      next: () => {

        alert('Produto enviado para API!');

      },

      error: () => {

        alert('Erro ao enviar produto!');

      }

    });

  }

  adicionarCarrinho(nome: string, imagem: string, preco: number){

    this.carrinho.push({
      nome: nome,
      imagem: imagem,
      preco: preco
    });

  }

  removerProduto(index: number){

    this.carrinho.splice(index, 1);

  }

  getTotal(){

    let total = 0;

    for(let produto of this.carrinho){

      total += produto.preco;

    }

    return total.toFixed(2);

  }

}