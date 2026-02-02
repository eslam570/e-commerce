import { Component, OnInit } from '@angular/core';
import { ProductCardComponent } from "../../shared/components/product-card/product-card.component";
import { ProductService } from '../../core/service/product.service';
import { Category, Product } from '../../core/models/api.interface';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { categoryService } from '../../core/service/category.service';


@Component({
  selector: 'app-home',
  imports: [ProductCardComponent,CarouselModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  products :Product[]=[]
  categories :Category[]=[]
constructor(private ProductService:ProductService, private categoryService:categoryService){}
isloading=false
ngOnInit(): void {
    this.getAllproducts()
    this.getAllCategories()
}

getAllproducts(){
  this.isloading=true
  this.ProductService.getAllproducts({}).subscribe({
    next:(response)=>{
      this.isloading=false
      this.products=response.data
    },
    error:(err)=>{
      this.isloading=false
      console.log(err);
      
    }
  })
}
getAllCategories(){
  this.categoryService.getAllCategories().subscribe({
    next:(response)=>{
      this.categories=response.data
    },
    error:(err)=>{
      console.log(err);
      
    }
  })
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
