import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BackButtonComponent } from '../../../shared/back-button/back-button.component';
import { HomeButtonComponent } from '../../../shared/home-button/home-button.component';
import { LogoutButtonComponent } from '../../../shared/logout-button/logout-button.component';

@Component({
  standalone: true,
  imports: [CommonModule, BackButtonComponent, LogoutButtonComponent],
  templateUrl: './admin-dashboard.component.html'
})
export class AdminDashboardComponent {

  constructor(private router: Router) {}

  go(path: string) {
    this.router.navigate([path]);
  }
}
