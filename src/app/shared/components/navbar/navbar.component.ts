import { Component, OnInit } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from '../../../core/service/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})

export class NavbarComponent implements OnInit {
  constructor( private auth: AuthService){}
  isLogin= false
pages:{title:string,path:string}[]=[
  {title:'Home',path:'home'},
  {title:'Product',path:'product'},
  {title:'Cart',path:'cart'},

]
authPages:{title:string,path:string}[]=[
  {title:'Login',path:'login'},
  {title:'Register',path:'register'},
 

]

 
   title = 'web-app';

  ngOnInit(): void {
    initFlowbite();
    this.auth.isLogin.subscribe({
      next :  (user)=>{
        console.log(user,"navbar")
        if(user){
          this.isLogin=true
        }else{
          this.isLogin=false
        }
      } 
    })
  }
logout(){
this.auth.logOut()
}
}
