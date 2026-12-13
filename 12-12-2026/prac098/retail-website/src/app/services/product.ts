import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Product {

  products = [
    {
      id: 101,
      name: 'Laptop',
      price: 55000,
      category: 'Electronics',
      image: '/images/laptop.jpeg',
      description: 'High performance laptop for work and gaming.'
    },
    {
      id: 102,
      name: 'Smartphone',
      price: 25000,
      category: 'Electronics',
      image: '/images/smartphone.jpeg',
      description: 'Latest smartphone with advanced features.'
    },
    {
      id: 103,
      name: 'Wireless Earbuds',
      price: 12000,
      category: 'Electronics',
      image: '/images/wireless-earbuds.jpeg',
      description: 'High quality wireless earbuds for music and calls.'
    },
    {
      id: 104,
      name: 'Keyboard',
      price: 1500,
      category: 'Accessories',
      image: '/images/keyboard.jpeg',
      description: 'Comfortable keyboard for everyday use.'
    },
    {
      id: 105,
      name: 'Smart Watch',
      price: 8000,
      category: 'Accessories',
      image: '/images/smart-watch.jpeg',
      description: 'Wireless smart watch with smooth navigation.'
    },
    {
      id: 106,
      name: 'Headphones',
      price: 2000,
      category: 'Electronics',
      image: '/images/headphones.jpeg',
      description: 'Enjoy high quality audio.'
    }
  ];

  getProducts() {
    return this.products;
  }

  getProductById(id: number) {
    return this.products.find(p => p.id === id);
  }

}