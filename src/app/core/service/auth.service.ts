import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { jwtDecode } from "jwt-decode";
import { Router } from '@angular/router';

export interface  UserData{
name : string ;
email : string;
password: string;
rePassword:string;
phone:string;
}
export interface  UserDataLogin{
email : string;
password: string;

}
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // userData : BehaviorSubject< any > =new BehaviorSubject(null)
   isLogin =new BehaviorSubject<boolean>(false)
 constructor(private http:HttpClient , private router:Router){ 
  
 }
 register(data :UserData) :Observable<any> {
return this.http.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`,data)
 }
 login(data :UserDataLogin) :Observable<any> {
return this.http.post(`https://ecommerce.routemisr.com/api/v1/auth/signin`,data)
 }
 forgotPasswords(data :{email : string}) :Observable<any> {
return this.http.post(`https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords`,data)
 }
 verifyResetCode(data :{resetCode : string}) :Observable<any> {
return this.http.post(`https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode`,data)
 }
 resetPassword(data :{email : string ,newPassword: string}) :Observable<any> {
return this.http.post(`https://ecommerce.routemisr.com/api/v1/auth/resetPassword`,data)
 }


decodedtoken(token : string){
const decoded = jwtDecode(token);
if (decoded) {
  this.isLogin.next(true)
}
// this.userData.next(decoded)
return decoded;
}
logOut(){
localStorage.removeItem("token")
this.isLogin.next(false)
this.router.navigate(["/login"])
}
}
