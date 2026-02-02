import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category, Response } from '../models/api.interface';
import { Product } from './../models/api.interface';

@Injectable({
  providedIn: 'root',
})
export class categoryService {
  constructor(private http:HttpClient){}



  getAllCategories():Observable<Response<Category>>{
    return this.http.get<Response<Category>>(`https://ecommerce.routemisr.com/api/v1/categories`)
  }
  getspecifictcatgory(id:string):Observable<{data:Product}>{
    return this.http.get<{data:Product}>(`https://ecommerce.routemisr.com/api/v1/categories/${id}`)
  }
 
}
