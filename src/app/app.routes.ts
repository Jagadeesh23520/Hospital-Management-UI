import { Routes } from '@angular/router';
// import { AdminLoginComponent } from './components/admin/admin-login.component';
// import { AdminDashboardComponent } from './components/admin/admin-dashboard.component';
import { HomeComponent } from './components/home/home.component';
import { AdminDoctorsComponent } from './components/admin/doctors/admin-doctors.component';
import { AdminPatientsComponent } from './components/admin/patients/admin-patients.component';
import { AdminAppointmentsComponent } from './components/admin/appointments/admin-appointments.component';
import { PatientLoginComponent } from './components/patient/login/patient-login.component';
import { PatientRegisterComponent } from './components/patient/register/patient-register.component';
import { BookAppointmentComponent } from './components/patient/book-appointment/book-appointment.component';
import { PatientHistoryComponent } from './components/patient/history/patient-history.component';
import { DoctorLoginComponent } from './components/doctor/login/doctor-login.component';
import { DoctorDashboardComponent } from './components/doctor/dashboard/doctor-dashboard.component';
import { AdminLoginComponent } from './components/admin/login/admin-login.component';
import { AdminDashboardComponent } from './components/admin/dashboard/admin-dashboard.component';
import { PatientDashboardComponent } from './components/patient/dashboard/patient-dashboard.component';
import { DoctorRegisterComponent } from './components/doctor/register/doctor-register.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },

  { path: 'admin/login', component: AdminLoginComponent },
  { path: 'admin/dashboard', component: AdminDashboardComponent },
  { path: 'admin/doctors', component: AdminDoctorsComponent },
  { path: 'admin/patients', component: AdminPatientsComponent },
  { path: 'admin/appointments', component: AdminAppointmentsComponent },

  { path: 'patient/login', component: PatientLoginComponent },
  { path: 'patient/register', component: PatientRegisterComponent },
  { path: 'patient/dashboard', component: PatientDashboardComponent },
  { path: 'patient/book', component: BookAppointmentComponent },
  { path: 'patient/history', component: PatientHistoryComponent },

  { path: 'doctor/login', component: DoctorLoginComponent },
  { path: 'doctor/register', component: DoctorRegisterComponent },
  { path: 'doctor/dashboard', component: DoctorDashboardComponent }

  // { path: 'admin', component: AdminLoginComponent },
  // { path: 'admin/dashboard', component: AdminDashboardComponent },

  // // Admin views
  // { path: 'admin/patients', component: PatientComponent },
  // { path: 'admin/doctors', component: DoctorComponent },
  // { path: 'admin/appointments', component: AppointmentComponent },

  // { path: '', redirectTo: 'admin', pathMatch: 'full' }

//   { path: 'admin/login', component: AdminLoginComponent },
// { path: 'admin/dashboard', component: AdminDashboardComponent },
// { path: 'admin/patients', component: AdminPatientsComponent },
// { path: 'admin/doctors', component: AdminDoctorsComponent },
// { path: 'admin/appointments', component: AdminAppointmentsComponent },

];
