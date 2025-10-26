import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ProfileService } from '../../../../core/services/profile.service';
import { AuthService } from '../../../../core/services/auth.services';
import { RoutineService } from '../../../../core/services/routine.service';
import { ProfileInterface } from '../../models/profile';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile implements OnInit {
  private profileService = inject(ProfileService);
  private authService = inject(AuthService);
  private routineService = inject(RoutineService);
  private router = inject(Router);

  profile: ProfileInterface | null = null;
  isLoading = false;
  errorMessage = '';
  openSection: string | null = null;
  currentTime: string = '';

  summary: any = null;
  routines: any[] = [];
  isLoadingSummary = false;
  isLoadingRoutines = false;

  ngOnInit() {
    this.loadProfile();
    this.loadSummary();
    this.loadRecentRoutines();
    this.updateTime();
    setInterval(() => this.updateTime(), 60000);
  }

  // 🧩 Perfil del usuario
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
        this.errorMessage = 'No se pudieron cargar los datos del perfil.';
      }
    });
  }

  // 📊 Resumen
  loadSummary() {
    this.isLoadingSummary = true;
    this.routineService.getRoutineSummary().subscribe({
      next: (res) => {
        this.summary = res;
        this.isLoadingSummary = false;
      },
      error: (err) => {
        this.isLoadingSummary = false;
        console.error('Error al cargar resumen:', err);
      }
    });
  }

  // 🕒 Últimas rutinas
  loadRecentRoutines() {
    this.isLoadingRoutines = true;
    this.routineService.getRecentRoutines().subscribe({
      next: (res) => {
        this.routines = res;
        this.isLoadingRoutines = false;
      },
      error: (err) => {
        this.isLoadingRoutines = false;
        console.error('Error al cargar rutinas:', err);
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
