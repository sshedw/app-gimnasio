import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private URL_API = 'http://localhost:4444/api/analytics';

  constructor(private http: HttpClient) {}

  // Obtener analíticas completas
  getRoutineAnalytics(): Observable<{ success: boolean; message: string; analytics: any[] }> {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };
    return this.http.get<{ success: boolean; message: string; analytics: any[] }>(
      `${this.URL_API}`,
      { headers }
    );
  }
}
