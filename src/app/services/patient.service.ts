import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE } from '../app.config';
// import { API_BASE } from './api.config';

@Injectable({ providedIn: 'root' })
export class PatientService {
    constructor(private http: HttpClient) { }

    registerPatient(data: any) {
        return this.http.post(`${API_BASE}/patients/register`, data);
    }
    getAllPatients() {
        return this.http.get<any[]>(`${API_BASE}/patients`);
    }

}
