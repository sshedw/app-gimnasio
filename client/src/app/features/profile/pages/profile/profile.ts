import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ProfileService} from '../../../../core/services/profile.services';
import { AuthService } from '../../../../core/services/auth.services';
import { ProfileInterface } from '../../models/profile';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile implements OnInit {

  private profileService = inject(ProfileService);
  private authService = inject(AuthService);
  private router = inject(Router);

  profile: ProfileInterface | null = null;
  isLoading = false;
  errorMessage = '';
  openSection: string | null = null;
  currentTime: string = '';

  ngOnInit() {
    this.loadProfile();
    this.updateTime();
    // Actualiza la hora cada minuto
    setInterval(() => this.updateTime(), 60000);
  }

  loadProfile() {
    this.isLoading = true;

    this.profileService.getProfile().subscribe({
      next: (res) => {
        console.log(res);
        this.profile = res;
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        console.error(err);
        this.errorMessage = 'No se pudieron cargar los datos del perfil.';
      }
    });
  }

  updateTime() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    this.currentTime = `${hours}:${minutes}`;
  }

  toggleSection(section: string) {
    this.openSection = this.openSection === section ? null : section;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
