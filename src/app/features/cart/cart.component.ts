import { Component, inject, OnInit } from '@angular/core';
import { CartService } from '../../core/service/cart.service';
import { ToastrService } from 'ngx-toastr';
import { CartResponse } from '../../core/models/api.interface';
import { FormControl, FormGroup, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  imports: [ɵInternalFormsSharedModule,ReactiveFormsModule],
templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent  implements OnInit{
  loadcount : boolean=false
  isloading :boolean= false
  currentindex :number=-1
  isformopen=false
cartdata :CartResponse |null=null
 private cartService=inject(CartService)
 private toastr=inject(ToastrService)
 ngOnInit(): void {
     this.getUsercart()
 }









getUsercart(){
  this.isloading=true
this.cartService.getUserCart().subscribe({
  
  next :(res)=>{
    this.isloading=false
    this.cartdata=res

  },
  error :err=>{
    this.isloading=false
    this.toastr.error(err.message)
  }

})
}
updateproductcount( count : number , id:string , currentindex: number){
  this.currentindex=currentindex
  this.loadcount=true
this.cartService.updateProductQuantity(id , count).subscribe({
  
next : (res)=>{
  this.loadcount=false
  console.log(res)
  this.cartdata=res
},
error : (err)=>{
  this.loadcount=false
  this.toastr.error(err.message)
}
})
}


removeitem(id : string){
  this.cartService.deleteSpecificProduct(id).subscribe({
    next :(res)=>{
      console.log(res);
      this.cartdata=res
      
    },
    error :(err)=>{
      this.toastr.error(err.message)
    }
  })
}

clearcart(){
  this.cartService.deleteCart().subscribe({
    next :(res)=>{
      console.log(res);
      this.cartdata=res
    },
    error :(err)=>{
      this.toastr.error(err.message)
    }
  })
}
checkOut(){
  if (this.addressFrom.invalid) {
  this.addressFrom.markAllAsTouched()
  return
    
  }
  this.cartService.checkoutSession(this.cartdata!.cartId ,{
    details:this.addressFrom.value.details!,
    phone:this.addressFrom.value.phone!,
    city:this.addressFrom.value.city!,
  }
  ).subscribe({
    next:(res)=>(
      console.log(res),
     window.location.href=res.session.url

    ),
    error:(err)=>(
      this.toastr.error(err.message)
    )
  })
}
addressFrom=new FormGroup({
details:new FormControl("",[Validators.required]),
phone:new FormControl("",[Validators.required]),
city:new FormControl("",[Validators.required])

})



}
