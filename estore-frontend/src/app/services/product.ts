import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Product {
  id?: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  category: string;
}

export interface Review {
  id?: string;
  productId: number;
  username: string;
  rating: number;
  comment: string;
  date?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:8081/api/products';
  private reviewUrl = 'http://localhost:8081/api/reviews';
  private cartUrl = 'http://localhost:8081/api/cart';

  constructor(private http: HttpClient) { }


  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }


  getReviews(productId: number): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.reviewUrl}/product/${productId}`);
  }

  addReview(review: Review): Observable<Review> {
    return this.http.post<Review>(this.reviewUrl, review);
  }


  getCart(): Observable<any[]> {
    return this.http.get<any[]>(this.cartUrl);
  }

  addToCart(productId: number, qty: number): Observable<any> {
    return this.http.post(`${this.cartUrl}/add`, { product: {id: productId}, quantity: qty });
  }

  removeFromCart(id: number): Observable<any> {
    return this.http.delete(`${this.cartUrl}/${id}`);
  }

  clearCart(): Observable<any> {
    return this.http.delete(`${this.cartUrl}/clear`);
  }


  saveProduct(product: any): Observable<any> {
    return this.http.post(this.apiUrl, product);
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
