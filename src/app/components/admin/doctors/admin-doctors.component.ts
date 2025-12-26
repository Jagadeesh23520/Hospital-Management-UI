import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BackButtonComponent } from '../../../shared/back-button/back-button.component';
import { DoctorService } from '../../../services/doctor.service';
import { PopupService } from '../../../shared/popup.service';
import { LogoutButtonComponent } from '../../../shared/logout-button/logout-button.component';
// import { DoctorService } from '../../services/doctor.service';
// import { PopupService } from '../../shared/popup.service';
// import { BackButtonComponent } from '../../shared/back-button/back-button.component';

@Component({
  standalone: true,
  imports: [CommonModule, BackButtonComponent, LogoutButtonComponent],
  templateUrl: './admin-doctors.component.html'
})
export class AdminDoctorsComponent implements OnInit {

  doctors: any[] = [];
  loading = true;

  constructor(
    private service: DoctorService,
    private popup: PopupService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.service.getAllDoctors().subscribe({
      next: res => {
        this.doctors = res;
        this.cdr.markForCheck();
        this.loading = false;
      },
      error: () => {
        this.popup.error('Failed to load doctors');
        this.loading = false;
      }
    });
  }
}
