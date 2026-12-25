import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EventList } from './event-list';

describe('EventList', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventList],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders all events initially', async () => {
    const fixture = TestBed.createComponent(EventList);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('app-event-card').length).toBe(8);
    expect(compiled.querySelector('.counter')?.textContent?.trim()).toBe('0');
  });

  it('filters by category', async () => {
    const fixture = TestBed.createComponent(EventList);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const workshopButton = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.filter-button'),
    ).find((button) => button.textContent?.trim() === 'Workshop');
    workshopButton?.click();
    await fixture.whenStable();

    expect(compiled.querySelectorAll('app-event-card').length).toBe(2);
  });

  it('updates favorites and shows the empty state', async () => {
    const fixture = TestBed.createComponent(EventList);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    compiled.querySelector<HTMLButtonElement>('.favorite-button')?.click();
    await fixture.whenStable();
    expect(compiled.querySelector('.counter')?.textContent?.trim()).toBe('1');
    expect(compiled.querySelector('.favorite-button')?.classList.contains('active')).toBe(true);

    compiled.querySelector<HTMLButtonElement>('.favorites-filter')?.click();
    await fixture.whenStable();
    expect(compiled.querySelectorAll('app-event-card').length).toBe(1);

    compiled.querySelector<HTMLButtonElement>('.favorite-button')?.click();
    await fixture.whenStable();
    expect(compiled.querySelector('.counter')?.textContent?.trim()).toBe('0');
    expect(compiled.querySelector('.empty-state')?.textContent?.trim()).toBe('No events available');
  });
});
