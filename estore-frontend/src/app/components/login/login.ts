import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  isLoginMode = true;
  email = '';
  password = '';
  fullName = '';
  errorMessage: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  toggleMode() {
    this.errorMessage = '';
    this.isLoginMode = !this.isLoginMode;
  }

  submit() {
    this.errorMessage = '';
    this.email = this.email.trim();
    this.password = this.password.trim();

    if (!this.email || !this.password || (!this.isLoginMode && !this.fullName)) {
      this.errorMessage = "❌ Veuillez remplir tous les champs.";
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.errorMessage = "❌ Format de l'email invalide.";
      return;
    }

    if (this.isLoginMode) {
      this.connecter();
    } else {
      this.enregistrer();
    }
  }

  connecter() {
    this.http.post('http://localhost:8081/api/auth/login', {email: this.email, password: this.password})
      .subscribe({
        next: (res: any) => {
          if(res && res.id) {
            localStorage.setItem('user', JSON.stringify(res));
            Swal.fire({
              title: 'Bienvenue, ' + res.fullName,
              text: 'Connexion réussie !',
              icon: 'success',
              timer: 2000,
              background: '#111', color: '#c5a059', showConfirmButton: false
            }).then(() => {
              this.router.navigate(['/']).then(() => window.location.reload());
            });
          } else {
            this.errorMessage = "❌ Email ou mot de passe incorrect.";
          }
        },
        error: () => this.errorMessage = "❌ Erreur de connexion au serveur."
      });
  }

  enregistrer() {
    const newUser = { email: this.email, password: this.password, fullName: this.fullName };

    this.http.post('http://localhost:8081/api/auth/register', newUser)
      .subscribe({
        next: () => {
          Swal.fire({
            icon: 'success',
            title: 'Compte créé !',
            text: 'Vous pouvez maintenant vous connecter.',
            background: '#111',
            color: '#c5a059',
            confirmButtonColor: '#c5a059'
          });
          this.isLoginMode = true;
        },
        error: (err) => {
          if (err.status === 400 && err.error && err.error.error) {
            this.errorMessage = "❌ " + err.error.error;
          } else {
            this.errorMessage = "❌ Problème lors de l'inscription.";
          }
        }
      });
  }
}
