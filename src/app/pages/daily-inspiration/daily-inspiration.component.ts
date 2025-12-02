import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // gives *ngIf, ngClass, date, etc.
import {
  Inspiration,
  InspirationService,
} from '../../services/inspiration.service';

@Component({
  selector: 'app-daily-inspiration',
  standalone: true,
  imports: [CommonModule], // <-- important!
  templateUrl: './daily-inspiration.component.html',
  styleUrl: './daily-inspiration.component.css',
})
export class DailyInspirationComponent implements OnInit {
  today = new Date();
  inspiration!: Inspiration;
  isAnimating = false;

  constructor(private inspirationService: InspirationService) {}

  ngOnInit(): void {
    this.loadToday();
  }

  loadToday(): void {
    this.animateCard(() => {
      this.inspiration = this.inspirationService.getTodayInspiration();
    });
  }

  getNewInspiration(): void {
    this.animateCard(() => {
      this.inspiration = this.inspirationService.getRandomInspiration();
    });
  }

  private animateCard(updateFn: () => void): void {
    this.isAnimating = false;
    setTimeout(() => {
      updateFn();
      this.isAnimating = true;
    }, 10);
  }
}
