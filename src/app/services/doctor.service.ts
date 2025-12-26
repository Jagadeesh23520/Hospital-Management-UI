import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_BASE } from '../app.config';

@Injectable({ providedIn: 'root' })
export class DoctorService {
    constructor(private http: HttpClient) { }

    getDoctors() {
        return this.http.get<any[]>(`${API_BASE}/doctors`);
    }
    getDoctorsByDepartment(dept: string) {
        return this.http.get<any[]>(`${API_BASE}/doctors/department/${dept}`);
    }
    getAllDoctors() {
        return this.http.get<any[]>(`${API_BASE}/doctors`);
    }
    registerDoctor(data: any) {
        return this.http.post(`${API_BASE}/doctors/register`, data);
    }

}
