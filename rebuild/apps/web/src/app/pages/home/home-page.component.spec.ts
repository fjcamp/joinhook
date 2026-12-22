import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';

import { HomePageComponent } from './home-page.component';

describe('HomePageComponent', () => {
  it('shows the institutional promise and the three primary journeys', async () => {
    await TestBed.configureTestingModule({
      imports: [HomePageComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelector('h1')?.textContent).toContain(
      'Del potencial turístico a un',
    );
    expect(host.querySelectorAll('.path-card')).toHaveLength(3);
    expect(host.querySelectorAll('.path-card .card-link')).toHaveLength(3);
    expect(host.querySelector('.path-track')?.getAttribute('tabindex')).toBe('0');

    fixture.destroy();
  });
});
