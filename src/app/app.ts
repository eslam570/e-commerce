import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { NavbarComponent } from "./shared/components/navbar/navbar.component";
import { FooterComponent } from "./shared/components/footer/footer.component";
import { AuthService } from './core/service/auth.service';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  constructor(private auth:AuthService){}
  protected readonly title = signal('eCommers');
  private Authservice=inject(AuthService)
 ngOnInit(): void {
    initFlowbite();
    const token = localStorage.getItem("token")
    if (token) {
      
     this.Authservice.decodedtoken(token)
    }
  }
}
