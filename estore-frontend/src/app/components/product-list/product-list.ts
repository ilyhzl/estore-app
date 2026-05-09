import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product';
import Swal from 'sweetalert2';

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
    this.productService.getProducts().subscribe(data => this.products = data);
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
      Swal.fire({ icon: 'info', title: 'Épuisé', text: 'Bientôt de retour en stock !', background: '#111', color: '#fff' });
      return;
    }

    this.productService.addToCart(p.id, 1).subscribe({
      next: () => {
        p.stock--; // Update local
        Swal.fire({
          toast: true, position: 'top-end', icon: 'success', title: 'Ajouté !',
          showConfirmButton: false, timer: 1500, background: '#111', color: '#c5a059'
        });
      }
    });
  }
}
