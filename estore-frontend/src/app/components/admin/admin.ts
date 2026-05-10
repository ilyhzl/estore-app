import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product';
import Swal from 'sweetalert2';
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

  chargerProduits() { this.productService.getProducts().subscribe(data => this.products = data); }

  editer(p: any) {
    this.currentProduct = { ...p };
    window.scrollTo(0,0);
  }

  resetForm() { this.currentProduct = { id: null, name: '', category: '', price: 0, stock: 0, imageUrl: '' }; }

  enregistrerProduit() {
    if(!this.currentProduct.name || !this.currentProduct.imageUrl) {
      Swal.fire({ icon: 'error', title: 'Oups', text: 'Nom et Image obligatoires !', background: '#111', color: '#fff' });
      return;
    }

    this.productService.saveProduct(this.currentProduct).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Parfait !',
          text: 'Le produit a été mis à jour.',
          background: '#0d0d0d',
          color: '#c5a059',
          confirmButtonColor: '#c5a059'
        });
        this.chargerProduits();
        this.resetForm();
      }
    });
  }

  supprimerProduit(id: number) {
    Swal.fire({
      title: 'Supprimer ?',
      text: "Cette action est irréversible !",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#c5a059',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer',
      background: '#111',
      color: '#fff'
    }).then((result) => {
      if (result.isConfirmed) {
        this.productService.deleteProduct(id).subscribe(() => {
          this.chargerProduits();
          Swal.fire({ title: 'Supprimé !', icon: 'success', background: '#111', color: '#c5a059', showConfirmButton: false, timer: 1000 });
        });
      }
    });
  }
}
