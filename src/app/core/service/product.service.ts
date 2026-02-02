import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Response } from '../models/api.interface';
import { Product } from './../models/api.interface';
interface paginationparametrs {
  limit?:number ,page?:number
}
@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http:HttpClient){}



  getAllproducts({limit=40 ,page=1    }:paginationparametrs):Observable<Response<Product>>{
    return this.http.get<Response<Product>>(`https://ecommerce.routemisr.com/api/v1/products?limit=${limit}&page=${page}`)
  }
  getspecifictoroduct(id:string):Observable<{data:Product}>{
    return this.http.get<{data:Product}>(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
  }

}
