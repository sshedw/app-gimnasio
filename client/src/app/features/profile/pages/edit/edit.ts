import { Component, OnInit, inject } from '@angular/core';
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
  styleUrls: ['./edit.scss']
})
export class Edit implements OnInit {
  private profileService = inject(ProfileService);
  private router = inject(Router);
  private authService = inject(AuthService);

  profile: ProfileInterface = {
    name: '',
    email: '',
    height: 0,
    weight: 0,
    age: 0,
    gender: '',
    avatar: ''
  };

  isLoading = false;
  errorMessage = '';
  successMessage = '';
  changingPassword = false;

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
    this.isLoading = true;
    this.profileService.getProfile().subscribe({
      next: (res) => {
        this.profile = res;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage = 'No se pudo cargar la información del perfil.';
      }
    });
  }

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
        this.errorMessage =
          err.error?.message || 'Error al actualizar el perfil.';
      }
    });
  }

  updatePassword(current: string, repeat: string, newPass: string) {
    if (!current || !repeat || !newPass) {
      this.errorMessage = 'Completa todos los campos.';
      return;
    }

    if (current !== repeat) {
      this.errorMessage = 'Las contraseñas actuales no coinciden.';
      return;
    }

    this.isLoading = true;
    this.profileService
      .updatePassword({ currentPassword: current, newPassword: newPass })
      .subscribe({
        next: () => {
          this.isLoading = false;
          this.successMessage = 'Contraseña actualizada.';
          this.changingPassword = false;
          setTimeout(() => (this.successMessage = ''), 3000);
        },
        error: () => {
          this.isLoading = false;
          this.errorMessage = 'Error al actualizar la contraseña.';
        }
      });
  }

  changeAvatar() {
    alert('Funcionalidad de subir avatar próximamente 📸');
  }

  clearError() {
    this.errorMessage = '';
    this.successMessage = '';
  }

  togglePasswordChange() {
    this.changingPassword = !this.changingPassword;
  }
}
