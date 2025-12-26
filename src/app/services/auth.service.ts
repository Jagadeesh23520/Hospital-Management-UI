import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE } from '../app.config';
// import { API_BASE } from './api.config';

@Injectable({ providedIn: 'root' })
export class AuthService {
    constructor(private http: HttpClient) { }

    patientLogin(data: any) {
        return this.http.post(`${API_BASE}/auth/patient/login`, data);
    }
    doctorLogin(data: any) {
        return this.http.post(`${API_BASE}/auth/doctor/login`, data);
    }
    adminLogin(data: any) {
        return this.http.post(`${API_BASE}/auth/admin/login`, data);
    }

}
