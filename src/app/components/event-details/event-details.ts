import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EVENTS } from '../event-list/event-list';

@Component({
  selector: 'app-event-details',
  imports: [CurrencyPipe, DatePipe, UpperCasePipe, RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  readonly id = input<string>();

  protected readonly event = computed(() => {
    const numericId = Number(this.id());
    return EVENTS.find((event) => event.id === numericId) ?? null;
  });
}
