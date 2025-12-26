import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BackButtonComponent } from '../../../shared/back-button/back-button.component';
import { DoctorService } from '../../../services/doctor.service';
import { PopupService } from '../../../shared/popup.service';
import { HomeButtonComponent } from '../../../shared/home-button/home-button.component';
// import { DoctorService } from '../../services/doctor.service';
// import { PopupService } from '../../shared/popup.service';
// import { BackButtonComponent } from '../../shared/back-button/back-button.component';

@Component({
    selector: 'app-doctor-register',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        BackButtonComponent,
        HomeButtonComponent
    ],
    templateUrl: './doctor-register.component.html'
})
export class DoctorRegisterComponent {

    doctor = {
        firstName: '',
        lastName: '',
        username: '',
        password: '',
        phone: '',
        department: ''
    };

    departments = [
        'ENT',
        'Cardiology',
        'Neurology',
        'Orthopedic',
        'General'
    ];

    loading = false;

    constructor(
        private doctorService: DoctorService,
        private router: Router,
        private popup: PopupService
    ) { }

    register() {

        if (!this.doctor.firstName ||
            !this.doctor.lastName ||
            !this.doctor.username ||
            !this.doctor.password ||
            !this.doctor.phone ||
            !this.doctor.department) {
            this.popup.error('All fields are required');
            return;
        }

        this.loading = true;

        this.doctorService.registerDoctor(this.doctor).subscribe({
            next: () => {
                this.popup.success('Doctor registered successfully');
                this.router.navigate(['/doctor/login']);
                this.loading = false;
            },
            error: err => {
                this.popup.error(err.error?.error || 'Registration failed');
                this.loading = false;
            }
        });
    }

    login() {
        this.router.navigate(['/doctor/login']);
    }
}
