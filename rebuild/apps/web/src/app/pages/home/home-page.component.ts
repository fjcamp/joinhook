import { Component, ElementRef, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'jh-home-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
})
export class HomePageComponent {
  @ViewChild('pathTrack')
  private pathTrack?: ElementRef<HTMLElement>;

  scrollPaths(direction: -1 | 1): void {
    const track = this.pathTrack?.nativeElement;
    if (!track) return;

    const firstCard = track.querySelector<HTMLElement>('.path-card');
    const gap = 16;
    const distance = (firstCard?.getBoundingClientRect().width ?? track.clientWidth * 0.8) + gap;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    track.scrollBy({
      left: direction * distance,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }
}
