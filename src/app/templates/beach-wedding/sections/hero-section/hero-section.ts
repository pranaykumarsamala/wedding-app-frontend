import { Component, AfterViewInit, OnDestroy } from '@angular/core';

import gsap from 'gsap';

@Component({
  selector: 'app-hero-section',
  imports: [],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss',
})
export class HeroSection implements AfterViewInit, OnDestroy {
  private animation!: gsap.core.Timeline;

  ngAfterViewInit(): void {
    this.animation = gsap.timeline({
      defaults: {
        ease: 'power3.out',
      },
    });

    // Curved wedding text animation
    this.animation.from('.wedding-title', {
      opacity: 0,
      duration: 1.5,
      attr: { startOffset: '100%' },
    });

    // Couple names animation
    this.animation.from(
      '.name-text',
      {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.3,
      },
      '-=0.5',
    );

    // Ampersand animation
    this.animation.from(
      '.ampersand',
      {
        scale: 0,
        rotation: -90,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
      },
      '-=0.7',
    );
  }

  ngOnDestroy(): void {
    this.animation?.kill();
  }
}
