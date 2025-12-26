import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { BackButtonComponent } from '../../../shared/back-button/back-button.component';
import { LogoutButtonComponent } from '../../../shared/logout-button/logout-button.component';
// import { BackButtonComponent } from '../../shared/back-button/back-button.component';

@Component({
    selector: 'app-patient-dashboard',
    standalone: true,
    imports: [CommonModule, BackButtonComponent, LogoutButtonComponent],
    templateUrl: './patient-dashboard.component.html'
})
export class PatientDashboardComponent implements OnInit {

    constructor(private router: Router) { }
    patient: any;

    ngOnInit() {
        this.patient = JSON.parse(localStorage.getItem('user') || '{}');
    }

    bookAppointment() {
        this.router.navigate(['/patient/book']);
    }

    appointmentHistory() {
        this.router.navigate(['/patient/history']);
    }
}
