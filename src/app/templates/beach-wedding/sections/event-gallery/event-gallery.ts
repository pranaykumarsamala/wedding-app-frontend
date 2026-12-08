import { Component, AfterViewInit, OnDestroy } from '@angular/core';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-event-gallery',
  imports: [],
  templateUrl: './event-gallery.html',
  styleUrl: './event-gallery.scss',
})
export class EventGallery implements AfterViewInit, OnDestroy {
  private ctx!: gsap.Context;

  ngAfterViewInit(): void {
    this.ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.event-frame img').forEach((img) => {
        gsap.fromTo(
          img,
          {
            scale: 1.25,
            opacity: 0.5,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: img,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      });
    }, '.event-gallery');
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }
}
