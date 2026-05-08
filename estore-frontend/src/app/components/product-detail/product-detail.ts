import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService, Review } from '../../services/product';
import { FormsModule } from '@angular/forms';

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

  constructor(private route: ActivatedRoute, private productService: ProductService) {}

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
    if(!name || !msg) {
      alert("Veuillez remplir tous les champs !");
      return;
    }
    const newReview: Review = {
      productId: this.productId,
      username: name,
      rating: Number(rate),
      comment: msg
    };

    this.productService.addReview(newReview).subscribe(() => {
      alert("✅ Avis publié avec succès !");
      this.chargerAvis(); // Re-charger la liste
    });
  }
}
