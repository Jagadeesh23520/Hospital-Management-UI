import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE } from '../app.config';
// import { API_BASE } from './api.config';

@Injectable({ providedIn: 'root' })
export class AppointmentService {

    constructor(private http: HttpClient) { }

    // bookAppointment(data: any) {
    //     return this.http.post(`${API_BASE}/appointments/book`, data);
    // }

    getPatientAppointments(patientId: number) {
        return this.http.get<any[]>(`${API_BASE}/appointments/patient/${patientId}`);
    }

    // cancelAppointment(id: number) {
    //     return this.http.put(`${API_BASE}/appointments/cancel/${id}`, {});
    // }

    getDoctorAppointments(doctorId: number) {
        return this.http.get<any[]>(
            `${API_BASE}/appointments/doctor/${doctorId}`
        );
    }

    updateAppointmentStatus(id: number, status: string) {
        return this.http.put(
            `${API_BASE}/appointments/status/${id}`,
            { status }
        );
    }
    getAllAppointments() {
        return this.http.get<any[]>(`${API_BASE}/appointments`);
    }
    getBookedSlots(doctorId: number, date: string) {
        return this.http.get<string[]>(
            `${API_BASE}/appointments/slots?doctorId=${doctorId}&date=${date}`
        );
    }

    bookAppointment(data: any) {
        return this.http.post(`${API_BASE}/appointments`, data);
    }


}
