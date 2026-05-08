import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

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

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.checkUser();
  }


  checkUser() {
    const userJson = localStorage.getItem('user');
    if (userJson) {
      this.currentUser = JSON.parse(userJson);
    } else {
      this.currentUser = null;
    }
  }


  deconnecter() {
    localStorage.removeItem('user');
    this.currentUser = null;
    alert("Vous avez été déconnecté.");
    this.router.navigate(['/login']);
  }
}
