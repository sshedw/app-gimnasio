import { Component, OnInit, inject, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { ProfileService } from '../../../../core/services/profile.services';
import { AuthService } from '../../../../core/services/auth.services';
import { ProfileInterface } from '../../models/profile';

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './edit.html',
  styleUrls: ['./edit.scss'],
  encapsulation: ViewEncapsulation.Emulated // asegura que el CSS se aplique localmente
})
export class Edit implements OnInit {

  private profileService = inject(ProfileService);
  private authService = inject(AuthService);
  private router = inject(Router);

  profile: ProfileInterface = {
    name: '',
    email: '',
    height: 0,
    weight: 0,
    age: 0
  };

  isLoading = false;
  errorMessage = '';
  successMessage = '';
  changingPassword = false;

  ngOnInit() {
    this.loadProfile();
  }

  // Obtener datos actuales del usuario
  loadProfile() {
    this.isLoading = true;
    this.profileService.getProfile().subscribe({
      next: (res) => {
        this.profile = res;
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        console.error(err);
        this.errorMessage = 'No se pudo cargar el perfil.';
      }
    });
  }

  // Guardar cambios de perfil
  updateProfile(form: NgForm) {
    if (form.invalid) return;
    this.errorMessage = '';
    this.isLoading = true;

    this.profileService.updateProfile(this.profile).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'Perfil actualizado correctamente.';
        setTimeout(() => (this.successMessage = ''), 3000);
      },
      error: (err) => {
        this.isLoading = false;
        if (err.status === 400 && err.error?.message) {
          this.errorMessage = err.error.message;
        } else {
          this.errorMessage = 'Error al actualizar el perfil.';
        }
      }
    });
  }

  // Cambiar contraseña
  updatePassword(current: string, repeat: string, newPass: string) {
    if (!current || !repeat || !newPass) {
      this.errorMessage = 'Completa todos los campos.';
      return;
    }
    if (current !== repeat) {
      this.errorMessage = 'Las contraseñas actuales no coinciden.';
      return;
    }

    this.errorMessage = '';
    this.isLoading = true;

    this.profileService
      .updatePassword({ currentPassword: current, newPassword: newPass })
      .subscribe({
        next: () => {
          this.isLoading = false;
          this.successMessage = 'Contraseña actualizada correctamente.';
          this.changingPassword = false;
          setTimeout(() => (this.successMessage = ''), 3000);
        },
        error: () => {
          this.isLoading = false;
          this.errorMessage = 'Error al actualizar la contraseña.';
        }
      });
  }

  clearError() {
    this.errorMessage = '';
    this.successMessage = '';
  }

  togglePasswordChange() {
    this.changingPassword = !this.changingPassword;
  }
}
