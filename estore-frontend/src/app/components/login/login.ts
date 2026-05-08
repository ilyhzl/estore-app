import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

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


    if (!this.email || !this.password || (!this.isLoginMode && !this.fullName)) {
      this.errorMessage = "❌ Veuillez remplir tous les champs.";
      return;
    }


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.errorMessage = "❌ Format de l'email invalide.";
      return;
    }

    // 3. Appel Backend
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
            this.router.navigate(['/']).then(() => window.location.reload());
          } else {
            this.errorMessage = "❌ Identifiants incorrects.";
          }
        },
        error: (err) => {
          this.errorMessage = "❌ Impossible de se connecter au serveur.";
        }
      });
  }

  enregistrer() {
    const newUser = { email: this.email, password: this.password, fullName: this.fullName };
    this.http.post('http://localhost:8081/api/auth/register', newUser)
      .subscribe({
        next: () => {
          alert("✅ Compte créé avec succès !");
          this.isLoginMode = true;
        },
        error: (err) => {

          this.errorMessage = err.error?.error || "❌ Une erreur est survenue lors de l'inscription.";
        }
      });
  }
}
