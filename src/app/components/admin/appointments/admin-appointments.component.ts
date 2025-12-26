import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BackButtonComponent } from '../../../shared/back-button/back-button.component';
import { AppointmentService } from '../../../services/appointment.service';
import { PopupService } from '../../../shared/popup.service';
import { LogoutButtonComponent } from '../../../shared/logout-button/logout-button.component';
// import { AppointmentService } from '../../services/appointment.service';
// import { PopupService } from '../../shared/popup.service';
// import { BackButtonComponent } from '../../shared/back-button/back-button.component';

@Component({
  standalone: true,
  imports: [CommonModule, BackButtonComponent, LogoutButtonComponent],
  templateUrl: './admin-appointments.component.html'
})
export class AdminAppointmentsComponent implements OnInit {

  appointments: any[] = [];
  loading = true;

  constructor(
    private service: AppointmentService,
    private popup: PopupService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.service.getAllAppointments().subscribe({
      next: res => {
        this.appointments = res;
        this.cdr.markForCheck();
        this.loading = false;
      },
      error: () => {
        this.popup.error('Failed to load appointments');
        this.loading = false;
      }
    });
  }
}
