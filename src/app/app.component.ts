import { Component } from '@angular/core';
import { HomeComponent } from './layout/home/home.component';
import { Product360Component } from './features/master/product-360/product-360.component';

@Component({
  selector: 'app-root',
  imports: [HomeComponent, Product360Component],

  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ffpl-product-catalog';
}
