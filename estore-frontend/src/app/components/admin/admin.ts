import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class AdminComponent implements OnInit {
  products: any[] = [];
  currentProduct: any = { id: null, name: '', category: '', price: 0, stock: 0, imageUrl: '' };

  constructor(private productService: ProductService) {}

  ngOnInit(): void { this.chargerProduits(); }

  chargerProduits() {
    this.productService.getProducts().subscribe(data => this.products = data);
  }

  editer(p: any) { this.currentProduct = { ...p }; }

  enregistrerProduit() {
    this.productService.saveProduct(this.currentProduct).subscribe(() => {
      alert("✅ Produit enregistré !");
      this.chargerProduits();
      this.currentProduct = { id: null, name: '', category: '', price: 0, stock: 0, imageUrl: '' };
    });
  }

  supprimerProduit(id: number) {
    if(confirm("Supprimer ?")) {
      this.productService.deleteProduct(id).subscribe(() => this.chargerProduits());
    }
  }
}
