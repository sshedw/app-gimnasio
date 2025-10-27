import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProgressService {
  private URL_API = 'http://localhost:4444/api/progress';

  constructor(private http: HttpClient) {}

  saveProgress(data: any): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };
    return this.http.post(this.URL_API, data, { headers });
  }

  getUserProgress(): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };
    return this.http.get(this.URL_API, { headers });
  }
}
