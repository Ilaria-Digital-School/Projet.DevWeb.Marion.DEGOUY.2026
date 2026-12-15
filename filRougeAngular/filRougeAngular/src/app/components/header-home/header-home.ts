import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-header-home',
  imports: [RouterLink],
  templateUrl: './header-home.html',
  styleUrl: './header-home.css',
})
export class HeaderHome {
  private router = inject(Router);
  authService = inject(AuthService);

  

  logout(){
    this.authService.logoutAuth();
    this.router.navigate(['/connexion-form']);
  }
}
