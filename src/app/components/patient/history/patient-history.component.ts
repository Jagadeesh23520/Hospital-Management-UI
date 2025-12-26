import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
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
    templateUrl: './patient-history.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PatientHistoryComponent implements OnInit {

    appointments: any[] = [];
    patientId!: number;


    constructor(
        private service: AppointmentService,
        private popup: PopupService,
        private cdr: ChangeDetectorRef
    ) { }

    trackById(index: number, item: any) {
        return item.id;
    }
    ngOnInit() {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        this.patientId = user.id;

        this.loadHistory();
    }

    loadHistory() {
        this.service.getPatientAppointments(this.patientId).subscribe({
            next: res => {
                this.appointments = res
                this.cdr.markForCheck();
                console.log("details inside:", this.appointments);
            },

            error: () => this.popup.error('Failed to load appointments')
        });
        console.log("details:", this.appointments);
    }

    cancelAppointment(id: number, status: string) {
        if (status === 'SOLVED' || status === 'REJECTED') {
            this.popup.error('Cannot cancel this appointment');
            return;
        }

        Swal.fire({
            title: 'Are you sure?',
            text: 'You want to cancel this appointment!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, Cancel it',
            cancelButtonText: 'No'
        }).then((result) => {
            if (result.isConfirmed) {
                this.service.updateAppointmentStatus(id, "CANCELLED").subscribe({
                    next: () => {
                        Swal.fire('Cancelled!', 'Appointment has been cancelled.', 'success');
                        this.loadHistory();
                    },
                    error: () => this.popup.error('Cancel failed')
                });

            }
        });
    }
}
