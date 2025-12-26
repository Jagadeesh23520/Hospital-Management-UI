import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BackButtonComponent } from '../../../shared/back-button/back-button.component';
import { AuthService } from '../../../services/auth.service';
import { PopupService } from '../../../shared/popup.service';
import { HomeButtonComponent } from '../../../shared/home-button/home-button.component';
// import { AuthService } from '../../services/auth.service';
// import { PopupService } from '../../shared/popup.service';
// import { BackButtonComponent } from '../../shared/back-button/back-button.component';

@Component({
    standalone: true,
    imports: [CommonModule, FormsModule, BackButtonComponent, HomeButtonComponent],
    templateUrl: './patient-login.component.html'
})
export class PatientLoginComponent {

    loginData = {
        username: '',
        password: ''
    };

    loading = false;

    constructor(
        private auth: AuthService,
        private router: Router,
        private popup: PopupService
    ) { }

    login() {
        if (!this.loginData.username || !this.loginData.password) {
            this.popup.error('Username & Password required');
            return;
        }

        this.loading = true;

        this.auth.patientLogin(this.loginData).subscribe({
            next: (res: any) => {
                localStorage.setItem('user', JSON.stringify(res));
                this.popup.success('Login successful');
                this.router.navigate(['/patient/dashboard']);
            },
            error: () => {
                this.popup.error('Invalid credentials');
                this.loading = false;
            }
        });
    }

    goToRegister() {
        this.router.navigate(['/patient/register']);
    }
}
