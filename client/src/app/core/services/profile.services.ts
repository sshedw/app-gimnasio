import { getPlatform, Injectable } from '@angular/core';
import { HttpClient, HttpHeaderResponse } from '@angular/common/http';
import { ProfileInterface } from '../../features/profile/models/profile';
import { map, Observable } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})

export class ProfileService {
    URL_API = 'http://localhost:4444/api/profile';

    selectedUser: ProfileInterface = {
        name: '',
        email: '',
        height: 0,
        weight: 0,
        age: 0,
        avatar: ''
    }

    constructor(private http: HttpClient) {}

    getProfile(): Observable<ProfileInterface> {
        const token = localStorage.getItem('token');
        const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`)
        return this.http.get<{user: ProfileInterface }>(`${this.URL_API}/`, {headers})
        .pipe(
            map((res)=> res.user)
        )
    }

    updateProfile(profile: ProfileInterface): Observable<ProfileInterface> {
        const token = localStorage.getItem('token') || '';
        const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`)
        return this.http.put<ProfileInterface>(`${this.URL_API}/`, profile, {headers})
    }
    
    uploadAavatar(formData: FormData): Observable<{avatarUrl: string}> {
        return this.http.post<{avatarUrl: string}>(`${this.URL_API}/avatar`, formData)
    }

    deleteProfile(): Observable<{message: string}> {
        return this.http.delete<{message: string}>(`${this.URL_API}/delete`);
    }

    updatePassword(data: { currentPassword: string; newPassword: string }) {
  const token = localStorage.getItem('token') || '';
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

  return this.http.put<{ message: string }>(
    `${this.URL_API}/updatePassword`,
    data,
    { headers }
  );
}

}