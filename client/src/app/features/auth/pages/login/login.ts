import { Component, inject } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../../core//services/auth.services';

@Component({
  selector: 'app-login',
  imports: [
    CommonModule, 
    FormsModule,
    RouterModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  constructor(public authService: AuthService) {}
  private router = inject(Router);

  isLoading = false;
  errorMessage = '';

  loginUser(form: NgForm) {
    if(form.invalid) return;
    this.errorMessage = '';
    this.isLoading = true; 

    this.authService.login(form.value).subscribe({ 
      next: (res) => {
        this.authService.saveToken(res.token);
        form.reset();
        this.router.navigate(['/profile']);
       },
       error: (err) => {
        this.isLoading = false;
        if(err.status === 400 && err.error?.message){
          this.errorMessage=err.error.message;
        } else {
          this.errorMessage = "Error al iniciar, Intentalo nuevamente."
        }
       }
    })
  }
  clearError() {
      this.errorMessage='';
  }

}
