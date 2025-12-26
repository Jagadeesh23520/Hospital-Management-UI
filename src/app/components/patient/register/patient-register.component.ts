import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BackButtonComponent } from '../../../shared/back-button/back-button.component';
import { PatientService } from '../../../services/patient.service';
import { PopupService } from '../../../shared/popup.service';
import { HomeButtonComponent } from '../../../shared/home-button/home-button.component';
// import { PatientService } from '../../services/patient.service';
// import { PopupService } from '../../shared/popup.service';
// import { BackButtonComponent } from '../../shared/back-button/back-button.component';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, BackButtonComponent, HomeButtonComponent],
  templateUrl: './patient-register.component.html'
})
export class PatientRegisterComponent {

  patient = {
    firstName: '',
    lastName: '',
    username: '',
    password: '',
    phone: ''
  };

  loading = false;

  constructor(
    private service: PatientService,
    private router: Router,
    private popup: PopupService
  ) {}

  register() {
    if (!this.patient.firstName || !this.patient.username || !this.patient.password) {
      this.popup.error('All fields are required');
      return;
    }

    this.loading = true;

    this.service.registerPatient(this.patient).subscribe({
      next: () => {
        this.popup.success('Registration successful');
        this.router.navigate(['/patient/login']);
      },
      error: () => {
        this.popup.error('Registration failed');
        this.loading = false;
      }
    });
  }
}
