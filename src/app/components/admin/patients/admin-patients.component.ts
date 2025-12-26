import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BackButtonComponent } from '../../../shared/back-button/back-button.component';
import { PatientService } from '../../../services/patient.service';
import { PopupService } from '../../../shared/popup.service';
import { Patient } from '../../../models/patient.model';
import { LogoutButtonComponent } from '../../../shared/logout-button/logout-button.component';
// import { PatientService } from '../../services/patient.service';
// import { PopupService } from '../../shared/popup.service';
// import { BackButtonComponent } from '../../shared/back-button/back-button.component';

@Component({
  standalone: true,
  imports: [CommonModule, BackButtonComponent, LogoutButtonComponent],
  templateUrl: './admin-patients.component.html'
})
export class AdminPatientsComponent implements OnInit {

  patients: Patient[] = [];
  loading = true;

  constructor(
    private service: PatientService,
    private popup: PopupService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.service.getAllPatients().subscribe({
      next: res => {
        this.patients = res;
        this.cdr.markForCheck();
        this.loading = false;
      },
      error: () => {
        this.popup.error('Failed to load patients');
        this.loading = false;
      }
    });
  }
}
