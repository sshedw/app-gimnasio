import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { AnalyticsService } from '../../../../core/services/analytics.service';

@Component({
  selector: 'app-analytics-dashboard',
  standalone: true,
  imports: [CommonModule, BaseChartDirective], // ✅ se reemplaza NgChartsModule
  providers: [provideCharts(withDefaultRegisterables())],
  templateUrl: './analyticsDashboard.html',
  styleUrl: './analyticsDashboard.scss'
})
export class AnalyticsDashboard implements OnInit {
  private analyticsService = inject(AnalyticsService);

  isLoading = false;
  errorMessage = '';
  analyticsData: any = null;

  // === Gráficos ===
  lineChartData!: ChartConfiguration<'line'>['data'];
  lineChartOptions!: ChartOptions<'line'>;

  barChartData!: ChartConfiguration<'bar'>['data'];
  barChartOptions!: ChartOptions<'bar'>;

  radarChartData!: ChartConfiguration<'radar'>['data'];
  radarChartOptions!: ChartOptions<'radar'>;

  ngOnInit() {
    this.loadAnalytics();
  }

  // Cargar datos analíticos desde el backend
  loadAnalytics() {
    this.isLoading = true;
    this.analyticsService.getRoutineAnalytics().subscribe({
      next: (res: any) => {
        this.isLoading = false;
        if (res.success && res.analytics.length > 0) {
          this.analyticsData = res.analytics;
          this.buildCharts();
        } else {
          this.errorMessage = 'No hay datos de progreso registrados aún.';
        }
      },
      error: (err) => {
        this.isLoading = false;
        console.error(err);
        this.errorMessage = 'Error al obtener los datos analíticos.';
      }
    });
  }

  // Construir gráficos
  buildCharts() {
    if (!this.analyticsData || this.analyticsData.length === 0) return;

    const dates = this.analyticsData.map((a: any) =>
      new Date(a.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })
    );

    const totalWeights = this.analyticsData.map((a: any) => a.totalWeight);
    const totalReps = this.analyticsData.map((a: any) => a.totalReps);
    const avgWeights = this.analyticsData.map((a: any) => a.avgWeightPerExercise);

    // === LINE ===
    this.lineChartData = {
      labels: dates,
      datasets: [
        {
          label: 'Peso total (kg)',
          data: totalWeights,
          borderColor: '#00ff9d',
          backgroundColor: 'rgba(0, 255, 157, 0.15)',
          fill: true,
          tension: 0.3
        },
        {
          label: 'Reps totales',
          data: totalReps,
          borderColor: '#00aaff',
          backgroundColor: 'rgba(0, 170, 255, 0.15)',
          fill: true,
          tension: 0.3
        }
      ]
    };

    this.lineChartOptions = {
      responsive: true,
      plugins: {
        legend: { labels: { color: '#fff' } },
        title: {
          display: true,
          text: 'Evolución General',
          color: '#fff',
          font: { size: 18, weight: 'bold' }
        }
      },
      scales: {
        x: { ticks: { color: '#aaa' }, grid: { color: '#222' } },
        y: { ticks: { color: '#aaa' }, grid: { color: '#222' } }
      }
    };

    // === BAR ===
    this.barChartData = {
      labels: dates,
      datasets: [
        {
          label: 'Promedio de peso por ejercicio (kg)',
          data: avgWeights,
          backgroundColor: '#00ff9d60',
          borderColor: '#00ff9d',
          borderWidth: 1.5
        }
      ]
    };

    this.barChartOptions = {
      responsive: true,
      plugins: {
        legend: { labels: { color: '#fff' } },
        title: {
          display: true,
          text: 'Promedio de Carga por Ejercicio',
          color: '#fff',
          font: { size: 18, weight: 'bold' }
        }
      },
      scales: {
        x: { ticks: { color: '#aaa' }, grid: { color: '#222' } },
        y: { ticks: { color: '#aaa' }, grid: { color: '#222' } }
      }
    };

    // === RADAR ===
    const lastEntry = this.analyticsData[this.analyticsData.length - 1];
    const muscleLabels: string[] = [];
    const muscleWeights: number[] = [];

    if (lastEntry?.days) {
      lastEntry.days.forEach((day: any) => {
        day.muscleGroups.forEach((group: any) => {
          muscleLabels.push(group.name);
          muscleWeights.push(group.totalWeight);
        });
      });
    }

    this.radarChartData = {
      labels: muscleLabels,
      datasets: [
        {
          label: 'Peso total por grupo (kg)',
          data: muscleWeights,
          borderColor: '#00ff9d',
          backgroundColor: 'rgba(0,255,157,0.2)',
          pointBackgroundColor: '#00ff9d',
          pointBorderColor: '#fff'
        }
      ]
    };

    this.radarChartOptions = {
      responsive: true,
      plugins: {
        legend: { labels: { color: '#fff' } },
        title: {
          display: true,
          text: 'Distribución por Grupo Muscular',
          color: '#fff',
          font: { size: 18, weight: 'bold' }
        }
      },
      scales: {
        r: {
          angleLines: { color: '#333' },
          grid: { color: '#333' },
          pointLabels: { color: '#fff', font: { size: 12 } },
          ticks: { color: '#aaa', backdropColor: 'transparent' }
        }
      }
    };
  }

  
}
