import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ProductService } from '../../services/product';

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
      alert("⚠️ Veuillez vous connecter pour finaliser votre commande !");
      this.router.navigate(['/login']);
    } else {
      this.router.navigate(['/checkout']);
    }
  }

  validerCommande() {
    if (confirm("Voulez-vous vraiment valider cette commande de " + this.total + " DH ?")) {
      this.productService.clearCart().subscribe(() => {
        alert("Commande validée avec succès ! Merci pour votre achat.");
        this.chargerPanier();
      });
    }
  }
}
