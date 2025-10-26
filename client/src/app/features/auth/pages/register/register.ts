import { Component, inject, ViewChild, OnInit } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.services';


@Component({
  selector: 'app-register',
  imports: [
    RouterModule,
    CommonModule,
    FormsModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register implements OnInit {

  @ViewChild('registerForm') registerForm!: NgForm;

  constructor(public authService: AuthService) {}
  private router = inject(Router);

  isLoading = false;
  errorMessage = '';
  confirmPassword = '';

  ngOnInit() {
    setTimeout(() => {
      if(this.registerForm) {
        this.registerForm.resetForm();
      }
    })
  }

  registerUser(form: NgForm) {
    if(form.invalid) return;

    // 🔹 Validar coincidencia de contraseñas antes de llamar al backend
    if (this.authService.selectedUser.password !== this.confirmPassword) {
      this.errorMessage = 'Las contraseñas no coinciden.';
      return;
    }

    this.errorMessage='';
    this.isLoading=true;

    this.authService.register(form.value).subscribe({ 
      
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
