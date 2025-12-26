import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BackButtonComponent } from '../../../shared/back-button/back-button.component';
import { DoctorService } from '../../../services/doctor.service';
import { AppointmentService } from '../../../services/appointment.service';
import { PopupService } from '../../../shared/popup.service';
import { Router } from '@angular/router';
import { LogoutButtonComponent } from '../../../shared/logout-button/logout-button.component';
// import { DoctorService } from '../../services/doctor.service';
// import { AppointmentService } from '../../services/appointment.service';
// import { PopupService } from '../../shared/popup.service';
// import { BackButtonComponent } from '../../shared/back-button/back-button.component';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, BackButtonComponent, LogoutButtonComponent],
  templateUrl: './book-appointment.component.html'
})
export class BookAppointmentComponent implements OnInit {

  patient: any;
  departments = ['ENT', 'Cardiology', 'General', 'Neurology'];
  doctors: any[] = [];

  selectedDepartment = '';
  selectedDoctor: any = null;
  selectedDate = '';
  selectedSlot = '';

  bookedSlots: string[] = [];

  timeSlots = ['10:00', '12:00', '14:00', '16:00', '18:00'];

  dates: string[] = [];

  constructor(
    private doctorService: DoctorService,
    private appointmentService: AppointmentService,
    private popup: PopupService,
    private router: Router
  ) {}

  ngOnInit() {
    this.patient = JSON.parse(localStorage.getItem('user') || '{}');
    this.generateDates();
  }

  generateDates() {
    const today = new Date();
    for (let i = 0; i <= 10; i++) {
      const d = new Date();
      d.setDate(today.getDate() + i);
      this.dates.push(d.toISOString().split('T')[0]);
    }
  }

  onDepartmentChange() {
    this.doctorService.getDoctorsByDepartment(this.selectedDepartment)
      .subscribe(res => {
        this.doctors = res;
        this.selectedDoctor = null;
      });
  }

  onDoctorChange() {
    this.selectedDate = '';
    this.bookedSlots = [];
  }

  onDateChange() {
    this.appointmentService
      .getBookedSlots(this.selectedDoctor.id, this.selectedDate)
      .subscribe(res => this.bookedSlots = res);
      console.log("timeslots:",this.bookedSlots);
      this.isBooked("10.00");
      console.log("timeslots update:",this.bookedSlots);
  }

  isBooked(slot: string): boolean {
    return this.bookedSlots.includes(slot);
  }

  bookAppointment() {
    if (!this.selectedSlot) {
      this.popup.error('Please select a time slot');
      return;
    }

    const payload = {
      patientId: this.patient.id,
      doctorId: this.selectedDoctor.id,
      patientName: this.patient.firstName + ' ' + this.patient.lastName,
      patientPhone: this.patient.phone,
      doctorName: this.selectedDoctor.firstName + ' ' + this.selectedDoctor.lastName,
      date: this.selectedDate,
      time: this.selectedSlot
    };

    this.appointmentService.bookAppointment(payload).subscribe({
      next: () => {
        this.popup.success('Appointment booked successfully');
        this.onDateChange();   // 🔁 refresh slots
        // this.resetForm(); 
        // this.isBooked("00.00");   
      },
      error: () => this.popup.error('Booking failed')
    });
    
  }

  loadBookedSlots() {
  this.appointmentService.getBookedSlots(this.selectedDoctor.id, this.selectedDate)
    .subscribe(data => {
      this.bookedSlots = data;
    //   this.updateSlotGrid();
    });
}

}
