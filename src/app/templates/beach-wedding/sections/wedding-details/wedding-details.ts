import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wedding-details',
  imports: [CommonModule],
  templateUrl: './wedding-details.html',
  styleUrl: './wedding-details.scss',
})
export class WeddingDetails implements OnInit, OnDestroy {
  images = [
    'assets/beach-images/gallery/beach-image.webp',
    'assets/beach-images/gallery/DSC.webp',
    'assets/beach-images/gallery/couple-walking.jpg',
  ];

  currentIndex = 0;
  isChanging = false;

  autoSlide?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.startAutoSlide();
  }

  startAutoSlide(): void {
    this.stopAutoSlide();

    this.autoSlide = setInterval(() => {
      this.nextSlide(false);
    }, 3000);
  }

  stopAutoSlide(): void {
    if (this.autoSlide) {
      clearInterval(this.autoSlide);
      this.autoSlide = undefined;
    }
  }

  nextSlide(resetTimer = true): void {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;

    if (resetTimer) {
      this.startAutoSlide();
    }
  }

  prevSlide(): void {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;

    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }
}
