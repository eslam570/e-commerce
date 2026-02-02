import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AuthService, UserData } from '../../core/service/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

  isLoading=false
 constructor( private auth:AuthService ,private toastr: ToastrService , private router:Router){
 }
  
login(value : UserData){
  this.isLoading=true
this.auth.login(value).subscribe({
  next:(response)=> {
    localStorage.setItem("token",response.token)
    this.auth.decodedtoken(response.token)
      this.isLoading=false
this.toastr.success("registration is success","Success")
   this.router.navigate(["/home"])
  },
  error:(err)=> {
    this.isLoading=false
    console.error(err)
    this.toastr.error(err.error.message,"Error")
  },
})
}



loginForm :FormGroup=new FormGroup({
  
    email: new FormControl("" ,[Validators.email,Validators.required]),
    password: new FormControl("" ,[Validators.required ,Validators.pattern(/^[A-Z][a-z@0-9]{8}/)]),
 

})
  


handlesubmit() {
  if( this.loginForm.invalid){
        this.loginForm.markAllAsTouched()

    return
  }
  const values=this.loginForm.value
  this.login(values)
console.log(this.loginForm.value);

}
matchPasswordvalidation(group:AbstractControl) : null | Record<string ,any>{
const password=group.get("password")?.value
const rePassword=group.get("rePassword")?.value
return password===rePassword ?null :{noMatching : true}


}




get emailController(){
  return this.loginForm.get("email")
}
get passwordController(){
  return this.loginForm.get("password")
}


forgetPassword(){
  this.router.navigate(["/reset-password"])
}





}
