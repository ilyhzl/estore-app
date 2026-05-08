import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class CheckoutComponent implements OnInit {

  etape: number = 1;
  totalPanier: number = 0;


  adresseLivraison = { adr: '', ville: '', tel: '' };

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {

    const user = localStorage.getItem('user');
    if (!user) {
      this.router.navigate(['/login']);
      return;
    }


    this.productService.getCart().subscribe((data: any) => {
      if (data) {
        this.totalPanier = data.reduce((acc: any, item: any) => acc + (item.product.price * item.quantity), 0);
      }
    });
  }


  passerAuPaiement(adr: string, ville: string, tel: string) {
    if (!adr || !ville || !tel) {
      alert("⚠️ Veuillez remplir les informations de livraison !");
      return;
    }
    this.adresseLivraison = { adr, ville, tel };
    this.etape = 2;
  }


  confirmerPaiement() {
    alert("Vérification de la carte... 💳");
    alert("Traitement de la commande pour " + this.adresseLivraison.ville + "... 🚚");

    this.productService.clearCart().subscribe({
      next: () => {
        alert("✅ Succès ! Votre commande est validée.");
        alert("Elle sera livrée à l'adresse : " + this.adresseLivraison.adr);
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error("Erreur paiement:", err);
        alert("Une erreur est survenue lors du paiement.");
      }
    });
  }
}
