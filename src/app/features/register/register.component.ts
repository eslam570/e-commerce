import { Component } from '@angular/core';
import {AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms'
import { AuthService, UserData } from '../../core/service/auth.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  isLoading=false
 constructor( private auth:AuthService ,private toastr: ToastrService , private router:Router){
 }
  
register(value : UserData){
  this.isLoading=true
this.auth.register(value).subscribe({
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



registerForm :FormGroup=new FormGroup({
  
    name: new FormControl("" ,[Validators.minLength(3) ,Validators.required]),
    email: new FormControl("" ,[Validators.email,Validators.required]),
    password: new FormControl("" ,[Validators.required ,Validators.pattern(/^[A-Z][a-z0-9]{8}/)]),
    rePassword: new FormControl("",),
    phone: new FormControl("", [Validators.required , Validators.pattern(/^(?:\+20|0)?1[0125][0-9]{8}$/) ])

},{validators: this.matchPasswordvalidation})
  


handlesubmit() {
  if( this.registerForm.invalid){
        this.registerForm.markAllAsTouched()

    return
  }
  const values=this.registerForm.value
  this.register(values)
console.log(this.registerForm.value);

}
matchPasswordvalidation(group:AbstractControl) : null | Record<string ,any>{
const password=group.get("password")?.value
const rePassword=group.get("rePassword")?.value
return password===rePassword ?null :{noMatching : true}


}



get nameController(){
  return this.registerForm.get("name")
}
get emailController(){
  return this.registerForm.get("email")
}
get passwordController(){
  return this.registerForm.get("password")
}
get rePasswordController(){
  return this.registerForm.get("rePassword")
}
get phoneController(){
  return this.registerForm.get("phone")
}


}
