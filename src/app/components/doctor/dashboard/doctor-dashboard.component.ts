import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BackButtonComponent } from '../../../shared/back-button/back-button.component';
import { AppointmentService } from '../../../services/appointment.service';
import { PopupService } from '../../../shared/popup.service';
import { LogoutButtonComponent } from '../../../shared/logout-button/logout-button.component';
import Swal from 'sweetalert2';
// import { AppointmentService } from '../../services/appointment.service';
// import { PopupService } from '../../shared/popup.service';
// import { BackButtonComponent } from '../../shared/back-button/back-button.component';

@Component({
  standalone: true,
  imports: [CommonModule, BackButtonComponent, LogoutButtonComponent],
  templateUrl: './doctor-dashboard.component.html'
})
export class DoctorDashboardComponent implements OnInit {

  doctorId!: number;
  appointments: any[] = [];
  loading = true;

  constructor(
    private service: AppointmentService,
    private popup: PopupService,
    private cdr: ChangeDetectorRef
  ) { }
  trackById(index: number, item: any) {
    return item.id;
  }
  ngOnInit() {
    const doctor = JSON.parse(localStorage.getItem('user') || '{}');
    this.doctorId = doctor.id;
    this.loadAppointments();
  }

  loadAppointments() {
    this.service.getDoctorAppointments(this.doctorId).subscribe({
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

  updateStatus(id: number, status: string) {
    let statu = 'Accept';
    if (status === 'REJECTED') {
      statu = 'Reject';
    }
    Swal.fire({
      title: 'Are you sure?',
      text: 'You want to ' + statu + ' this appointment!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, ' + statu + ' it',
      cancelButtonText: 'No'
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.updateAppointmentStatus(id, status).subscribe({
          next: () => {
            Swal.fire(statu + 'led!', 'Appointment has been ' + statu + 'led.', 'success');
            this.loadAppointments();
          },
          error: () => this.popup.error('Update failed')
        });


      }
    });

  }
}
