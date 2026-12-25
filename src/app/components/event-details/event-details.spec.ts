import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EventDetails } from './event-details';

describe('EventDetails', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventDetails],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('displays the event matching the id', async () => {
    const fixture = TestBed.createComponent(EventDetails);
    fixture.componentRef.setInput('id', '1');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('TypeScript Workshop');
  });

  it('shows an error message for an unknown id', async () => {
    const fixture = TestBed.createComponent(EventDetails);
    fixture.componentRef.setInput('id', '999');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Event not found');
  });
});
