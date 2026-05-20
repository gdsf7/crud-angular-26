import { Injectable } from '@angular/core';
import { addDoc, collection, Firestore } from '@angular/fire/firestore';
import { Produto } from '../model/produto';

@Injectable({
  providedIn: 'root',
})
export class ProdutoService {
  constructor(private fireStore:Firestore){

  }

  salvarProduto(produto:Produto){
    // Pega a referencia
    const ref = collection(this.fireStore, 'produtos');
    // Adiciona o item na coleção
    addDoc(ref, produto);
  }
}
