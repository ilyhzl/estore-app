import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from './services/product';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  title = 'estore-frontend';
  currentUser: any = null;

  constructor(private router: Router, private productService: ProductService) {}

  ngOnInit(): void { this.checkUser(); }

  checkUser() {
    const userJson = localStorage.getItem('user');
    if (userJson) { this.currentUser = JSON.parse(userJson); }
  }

  deconnecter() {
    Swal.fire({
      title: 'Déconnexion',
      text: "Voulez-vous vider votre panier et quitter ?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#c5a059',
      cancelButtonColor: '#333',
      confirmButtonText: 'Oui, quitter',
      background: '#111', color: '#fff'
    }).then((result) => {
      if (result.isConfirmed) {
        this.productService.clearCart().subscribe({
          next: () => {
            localStorage.removeItem('user');
            this.currentUser = null;
            this.router.navigate(['/login']).then(() => window.location.reload());
          },
          error: (err: any) => {
            console.error(err);
            localStorage.removeItem('user');
            window.location.reload();
          }
        });
      }
    });
  }
}
