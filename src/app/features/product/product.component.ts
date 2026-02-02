import { Component, OnInit } from '@angular/core';
import { ProductCardComponent } from "../../shared/components/product-card/product-card.component";
import { Product } from '../../core/models/api.interface';
import { ProductService } from '../../core/service/product.service';

@Component({
  selector: 'app-product',
  imports: [ProductCardComponent],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css',
})
export class ProductComponent implements OnInit{
 products :Product[]=[]
constructor(private ProductService:ProductService){}
isloading=false
ngOnInit(): void {
    this.getAllproducts()
}

getAllproducts(){
  this.isloading=true
  this.ProductService.getAllproducts({}).subscribe({
    next:(response)=>{
      this.isloading=false
      console.log(response.data)
      this.products=response.data
    },
    error:(err)=>{
      this.isloading=false
      console.log(err);
      
    }
  })
}
}
