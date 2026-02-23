import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Apiservices {
  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http
      .get<{ products: any[] }>('https://dummyjson.com/products')
      .pipe(
        catchError(() =>
          of({
            products: [
              {
                id: 1,
                title: 'Sample Laptop',
                description: 'High-performance laptop suitable for work and study.',
                price: 899,
                thumbnail:
                  'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop',
              },
              {
                id: 2,
                title: 'Wireless Headphones',
                description: 'Noise-cancelling wireless headphones with long battery life.',
                price: 199,
                thumbnail:
                  'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=600&h=400&fit=crop',
              },
              {
                id: 3,
                title: 'Smartphone',
                description: 'Modern smartphone with excellent camera and display.',
                price: 699,
                thumbnail:
                  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=400&fit=crop',
              },
            ],
          })
        )
      );
  }

  getsingleProduct(id: string) {
    return this.http.get(`https://dummyjson.com/products/${id}`);
  }
}
