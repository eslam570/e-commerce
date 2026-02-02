 import { Component } from '@angular/core';
import { ProductService } from '../../core/service/product.service';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { Product } from '../../core/models/api.interface';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { CartService } from '../../core/service/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-details',
  imports: [CarouselModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
  
})
export class ProductDetailsComponent {
  constructor(private prodcutservice:ProductService, private route:ActivatedRoute ,private CartService:CartService ,private toaster:ToastrService ){}
   isloading=false
product :Product |null=null
 ngOnInit(): void {
  this.route.paramMap.subscribe(map => {
    const id = map.get('id');
    if (id) {
      this.getproductDetails(id);
    }
  });
}


addProductToCart(pID:string){
this.CartService.addProductToCart(pID).subscribe({
next : (res)=>{
  this.toaster.success(res.message)
},
error:(err)=>{
  this.toaster.error(err.message)
}
})
}



 

  getproductDetails(id: string) {
    this.isloading=true
  this.prodcutservice.getspecifictoroduct(id).subscribe({
    next: (response: { data: Product; }) => {
      console.log(response.data);
      this.isloading=false
      if (response.data) {
        this.product = response.data;
      }
    },
    error: (err) => {
      this.isloading=false
      console.log(err);
    }
  });
}




customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    autoplaySpeed:500,
    autoplay:true,
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 7
      }
    },
    nav: true,
    margin:10,
  }

}
