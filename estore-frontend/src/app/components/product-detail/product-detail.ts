import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService, Review } from '../../services/product';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetailComponent implements OnInit {
  reviews: Review[] = [];
  productId!: number;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productId = Number(id);
      this.chargerAvis();
    }
  }

  chargerAvis() {
    this.productService.getReviews(this.productId).subscribe((data: any) => {
      this.reviews = data;
    });
  }

  posterAvis(name: string, rate: any, msg: string) {

    const user = localStorage.getItem('user');

    if (!user) {
      Swal.fire({
        icon: 'warning',
        title: 'Accès limité',
        text: 'Veuillez vous connecter pour laisser un avis sur nos produits.',
        background: '#0d0d0d',
        color: '#fff',
        confirmButtonColor: '#c5a059',
        confirmButtonText: 'Se connecter'
      }).then(() => {
        this.router.navigate(['/login']);
      });
      return;
    }


    if(!name || !msg) {
      Swal.fire({ icon: 'error', title: 'Oups...', text: 'Champs incomplets !', background: '#0d0d0d', color: '#fff' });
      return;
    }


    const newReview: Review = {
      productId: this.productId,
      username: name,
      rating: Number(rate),
      comment: msg
    };

    this.productService.addReview(newReview).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Avis publié !',
          text: 'Merci pour votre retour d\'expérience.',
          background: '#0d0d0d',
          color: '#c5a059',
          showConfirmButton: false,
          timer: 2000
        });
        this.chargerAvis();
      }
    });
  }
}
