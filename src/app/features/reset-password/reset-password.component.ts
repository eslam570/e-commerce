import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../core/service/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css',
})
export class ResetPasswordComponent {
  private toastr=inject(ToastrService)
  private authservice=inject(AuthService)
  private router= inject(Router)
step=1
forgetPasswordForm :FormGroup=new FormGroup({
    
    email: new FormControl("" ,[Validators.email,Validators.required]),
})
codeVerifyForm :FormGroup=new FormGroup({
    resetCode: new FormControl("" ,[Validators.minLength(6),Validators.required]),
})
resetPasswordForm :FormGroup=new FormGroup({
      email: new FormControl("" ,[Validators.email,Validators.required]),
     newPassword: new FormControl("" ,[Validators.pattern(/^[A-Z][a-z0-9]{8}/),Validators.required]),
})

handleForgetPassword(){
  if (this.forgetPasswordForm.invalid) {
    this.forgetPasswordForm.markAllAsTouched()
    return
  }
  this.authservice.forgotPasswords(this.forgetPasswordForm.value).subscribe({
    next : (res)=>(
      console.log(this.forgetPasswordForm.value),
      
     this.step=2
     

    ),
    error :(err) =>(
            console.log(this.forgetPasswordForm.value),

      this.toastr.error(err.message)
    )
  })
  this.forgetPasswordForm.value.email
  this.resetPasswordForm.get("email")?.patchValue(this.forgetPasswordForm.value.email)
}
handleCodeVerify(){
   if (this.codeVerifyForm.invalid) {
    this.codeVerifyForm.markAllAsTouched()
    return
  }
  this.authservice.verifyResetCode(this.codeVerifyForm.value.resetCode).subscribe({
    next : (res)=>(
  this.step=3

    ),
    error :(err) =>(

      this.toastr.error(err.message)
    )
    
  })
}
handleResetPassword(){
   if (this.resetPasswordForm.invalid) {
    this.resetPasswordForm.markAllAsTouched()
    return

  }
  this.authservice.resetPassword({email: this.resetPasswordForm.value.email , newPassword :this.resetPasswordForm.value.newPassword}).subscribe({
    next :(res)=>(
this.toastr.success("Password Reset Successfully"),
localStorage.setItem("token",res.token),
this.authservice.decodedtoken(res.token),
this.router.navigate(["/home"])

   
  ),
  error :(err) =>(

      this.toastr.error(err.message)
    )
  
  })
}

get emailController(){
  return this.forgetPasswordForm.get("email")
}
get codeController(){
  return this.codeVerifyForm.get("resetCode")
}
get emailControllerFromResetform(){
  return this.resetPasswordForm.get("email")
}

get resetpasswordController(){
  return this.resetPasswordForm.get("newPassword")
}








}
