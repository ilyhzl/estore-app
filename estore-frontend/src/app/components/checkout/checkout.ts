import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ProductService } from '../../services/product';
import Swal from 'sweetalert2';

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
    if (!user) { this.router.navigate(['/login']); return; }

    this.productService.getCart().subscribe((data: any) => {
      if (data) {
        this.totalPanier = data.reduce((acc: any, item: any) => acc + (item.product.price * item.quantity), 0);
      }
    });
  }

  passerAuPaiement(adr: string, ville: string, tel: string) {
    if (!adr || !ville || !tel) {
      Swal.fire({ icon: 'warning', title: 'Infos manquantes', text: 'Veuillez remplir l\'adresse de livraison.', background: '#111', color: '#fff' });
      return;
    }
    this.adresseLivraison = { adr, ville, tel };
    this.etape = 2;
  }

  confirmerPaiement(card: string, exp: string, cvv: string, name: string) {
    if (!card || !exp || !cvv || !name) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur Paiement',
        text: 'Veuillez remplir toutes les coordonnées bancaires.',
        background: '#111',
        color: '#fff',
        confirmButtonColor: '#c5a059'
      });
      return;
    }

    Swal.fire({
      title: 'Paiement en cours...',
      background: '#111', color: '#fff',
      didOpen: () => { Swal.showLoading(); }
    });

    setTimeout(() => {
      this.productService.clearCart().subscribe({
        next: () => {
          Swal.fire({
            icon: 'success',
            title: 'Paiement Accepté !',
            text: 'Merci ' + name + ', votre commande est validée.',
            background: '#111',
            color: '#c5a059',
            confirmButtonColor: '#c5a059'
          }).then(() => this.router.navigate(['/']));
        },
        error: (err: any) => {
          Swal.fire({ icon: 'error', title: 'Erreur', text: 'Problème technique.', background: '#111', color: '#fff' });
        }
      });
    }, 2000);
  }
}
