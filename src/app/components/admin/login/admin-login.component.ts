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
  templateUrl: './admin-login.component.html'
})
export class AdminLoginComponent {

  login = { username: '', password: '' };
  loading = false;

  constructor(
    private auth: AuthService,
    private router: Router,
    private popup: PopupService
  ) {}

  submit() {
    this.loading = true;

    this.auth.adminLogin(this.login).subscribe({
      next: res => {
        localStorage.setItem('role', 'ADMIN');
        localStorage.setItem('user', JSON.stringify(res));
        this.popup.success('Admin login successful');
        this.router.navigate(['/admin/dashboard']);
        this.loading = false;
      },
      error: () => {
        this.popup.error('Invalid admin credentials');
        this.loading = false;
      }
    });
  }
}
