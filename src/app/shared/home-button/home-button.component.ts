import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button class="btn btn-primary float-end"
            (click)="goHome()">
      Home
    </button>
  `
})
export class HomeButtonComponent {

  constructor(private router: Router) {}

  goHome() {
    this.router.navigate(['/']);
  }
}
