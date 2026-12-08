import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';

import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-countdown-section',
  imports: [CommonModule],
  templateUrl: './countdown-section.html',
  styleUrl: './countdown-section.scss',
})
export class CountdownSection implements OnInit, OnDestroy {
  days = '00';
  hours = '00';
  minutes = '00';
  seconds = '00';

  isWeddingTime = false;

  // December 20, 2026 - 6:00 PM IST
  weddingDate = new Date('2026-12-20T18:00:00+05:30').getTime();

  countdownInterval: ReturnType<typeof setInterval> | undefined;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.updateCountdown();

    this.countdownInterval = setInterval(() => {
      this.updateCountdown();

      // Force Angular UI update
      this.cdr.detectChanges();
    }, 1000);
  }

  updateCountdown(): void {
    const now = Date.now();
    const distance = this.weddingDate - now;

    if (distance <= 0) {
      this.days = '00';
      this.hours = '00';
      this.minutes = '00';
      this.seconds = '00';

      this.isWeddingTime = true;

      if (this.countdownInterval) {
        clearInterval(this.countdownInterval);
      }

      return;
    }

    const totalSeconds = Math.floor(distance / 1000);

    // Total remaining hours
    const totalHours = Math.floor(totalSeconds / 3600);

    // Remaining minutes
    const remainingMinutes = Math.floor((totalSeconds % 3600) / 60);

    // Remaining seconds
    const remainingSeconds = totalSeconds % 60;

    this.days = String(totalHours).padStart(2, '0');
    this.hours = String(remainingMinutes).padStart(2, '0');
    this.minutes = String(remainingSeconds).padStart(2, '0');

    // Not required for a 3-part countdown
    this.seconds = '00';
  }

  ngOnDestroy(): void {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
  }
}
