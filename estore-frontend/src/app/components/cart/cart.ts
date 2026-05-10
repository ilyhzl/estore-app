import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ProductService } from '../../services/product';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  total: number = 0;

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.chargerPanier();
  }

  chargerPanier() {
    this.productService.getCart().subscribe((data: any) => {
      this.cartItems = data;
      this.calculerTotal();
    });
  }

  calculerTotal() {
    this.total = this.cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  }

  supprimer(id: number) {
    this.productService.removeFromCart(id).subscribe(() => {
      this.chargerPanier();
    });
  }


  allerAuPaiement() {
    const user = localStorage.getItem('user');

    if (!user) {
      Swal.fire({
        icon: 'warning',
        title: 'Connexion requise',
        text: 'Veuillez vous connecter pour finaliser votre commande !',
        background: '#0d0d0d',
        color: '#fff',
        confirmButtonColor: '#c5a059',
        confirmButtonText: 'Se connecter'
      }).then((result) => {
        if (result.isConfirmed) {
          this.router.navigate(['/login']);
        }
      });
    } else {
      this.router.navigate(['/checkout']);
    }
  }

  validerCommande() {
    if (confirm("Voulez-vous vraiment valider cette commande ?")) {
      this.productService.clearCart().subscribe(() => {
        this.chargerPanier();
      });
    }
  }
}
