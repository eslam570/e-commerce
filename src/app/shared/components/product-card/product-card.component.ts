import { Component, Input, input } from '@angular/core';
import { Product } from '../../../core/models/api.interface';
import { RouterLink } from "@angular/router";
import { CartService } from '../../../core/service/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
})
export class ProductCardComponent {
  constructor( private cartservice: CartService ,private toaster: ToastrService){}
addProductToCart(pID:string){
this.cartservice.addProductToCart(pID).subscribe({
next : (res)=>{
  this.toaster.success(res.message)
},
error:(err)=>{
  this.toaster.error(err.message)
}
})
}

@Input()
product!: Product ;

}
