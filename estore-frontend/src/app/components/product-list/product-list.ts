import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent implements OnInit {
  products: any[] = [];
  searchTerm: string = '';
  selectedCategory: string = 'Tous';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe((data: any) => {
      this.products = data;
    });
  }

  get filteredProducts() {
    return this.products.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchCategory = this.selectedCategory === 'Tous' || p.category === this.selectedCategory;
      return matchSearch && matchCategory;
    });
  }

  ajouterAuPanier(p: any) {
    if (p.stock <= 0) {
      alert("Désolé, ce produit est en rupture de stock !");
      return;
    }
  this.productService.addToCart(p.id, 1).subscribe({
    next: () => {
      p.stock--;
      alert(p.name + " ajouté !");
    }
  });

    this.productService.addToCart(p.id, 1).subscribe({
      next: () => {
        p.stock--;
        alert(p.name + " ajouté au panier !");
      },
      error: (err: any) => {
        console.error("Erreur stock:", err);
        alert("Erreur lors de l'ajout au panier.");
      }
    });
  }
}
