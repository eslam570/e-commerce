import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CartResponse, Response } from '../models/api.interface';
import { Product } from './../models/api.interface';
interface paginationparametrs {
  limit?:number ,page?:number
}
@Injectable({
  providedIn: 'root',
})
export class CartService {
  constructor(private http:HttpClient){}



 addProductToCart(productId:string ):Observable<any>{
 return this.http.post<any>(`https://ecommerce.routemisr.com/api/v1/cart`,{productId},{
    headers:{
        token : localStorage.getItem("token") || ""
    }
 })
}
 updateProductQuantity(productId:string , count:number ):Observable<CartResponse>{
 return this.http.put<CartResponse>(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`,{count},{
    headers:{
        token : localStorage.getItem("token") || ""
    }
 })
}
 deleteSpecificProduct(productId: string):Observable<CartResponse>{
 return this.http.delete<CartResponse>(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`,{
    headers:{
        token : localStorage.getItem("token") || ""
    }
 })
}
 deleteCart( ):Observable<any>{
 return this.http.delete(`https://ecommerce.routemisr.com/api/v1/cart`,{
    headers:{
        token : localStorage.getItem("token") || ""
    }
 })
}
getUserCart( ):Observable<CartResponse>{
 return this.http.get<CartResponse>(`https://ecommerce.routemisr.com/api/v1/cart`,{
    headers:{
        token : localStorage.getItem("token") || ""
    }
 })
}
checkoutSession(cart_id:string ,shippingAddress:{ details:string , phone:string , city: string }):Observable<{session:{url:string}}>{
 return this.http.post<{session:{url:string}}>(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cart_id}?http://localhost:4200`,
  {
  
    shippingAddress:shippingAddress
     
 }
 ,{
    headers:{
        token : localStorage.getItem("token") || ""
    }
 })
}








}
