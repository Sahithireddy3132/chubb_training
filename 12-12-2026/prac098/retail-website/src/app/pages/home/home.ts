import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../services/product';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  productService = inject(Product);

  products = this.productService.getProducts();

  offers = [
    {
      title: 'Electronics Sale',
      subtitle: 'Upgrade your technology',
      discount: 'Up to 40% OFF',
      image: '/images/Electronics-sales.jpeg',
      color: 'electronics'
    },
    {
      title: 'Home Essentials',
      subtitle: 'Make your home beautiful',
      discount: 'Starting ₹299',
      image: '/images/Home-essentials.jpeg',
      color: 'home'
    },
    {
      title: 'Accessories',
      subtitle: 'Everyday essentials',
      discount: 'Up to 50% OFF',
      image: '/images/Accessories.jpeg',
      color: 'accessories'
    },
    {
      title: 'Special Offers',
      subtitle: 'Discover exciting deals',
      discount: 'Limited Time Offers',
      image: '/images/Special-offer.jpeg',
      color: 'offers'
    }
  ];

}