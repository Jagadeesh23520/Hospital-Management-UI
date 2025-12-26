import { Component } from '@angular/core';
import { Location, CommonModule } from '@angular/common';

@Component({
  selector: 'app-back-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button class="btn btn-secondary mb-3" (click)="goBack()">← Back</button>
  `
})
export class BackButtonComponent {
  constructor(private location: Location) {}
  goBack() {
    this.location.back();
  }
}
