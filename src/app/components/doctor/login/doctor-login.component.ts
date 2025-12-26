import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { PopupService } from '../../../shared/popup.service';
import { BackButtonComponent } from '../../../shared/back-button/back-button.component';
import { HomeButtonComponent } from '../../../shared/home-button/home-button.component';
// import { AuthService } from '../../services/auth.service';
// import { PopupService } from '../../shared/popup.service';

@Component({
    standalone: true,
    imports: [CommonModule, FormsModule, BackButtonComponent, HomeButtonComponent],
    templateUrl: './doctor-login.component.html'
})
export class DoctorLoginComponent {

    login = {
        username: '',
        password: ''
    };

    loading = false;

    constructor(
        private auth: AuthService,
        private router: Router,
        private popup: PopupService
    ) { }

    submit() {
        this.loading = true;

        this.auth.doctorLogin(this.login).subscribe({
            next: res => {
                localStorage.setItem('user', JSON.stringify(res));
                localStorage.setItem('role', 'DOCTOR');
                this.popup.success('Login successful');
                this.router.navigate(['/doctor/dashboard']);
                this.loading = false;
            },
            error: () => {
                this.popup.error('Invalid credentials');
                this.loading = false;
            }
        });
    }
    goToRegister() {
        this.router.navigate(['/doctor/register']);
    }
}
