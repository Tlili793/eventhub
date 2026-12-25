import { Component, computed, signal } from '@angular/core';

import { Event } from '../../event.model';
import { EventCard } from '../event-card/event-card';

export const EVENTS: Event[] = [
  {
    id: 1,
    title: 'TypeScript Workshop',
    category: 'Workshop',
    date: '2026-11-15',
    place: 'Campus, Room B204',
    price: 0,
    imageUrl: 'assets/typescript.svg',
    description:
      'Hands-on introduction to TypeScript: types, interfaces, generics and practical patterns for modern web apps.',
  },
  {
    id: 2,
    title: 'Angular Signals Deep Dive',
    category: 'Workshop',
    date: '2026-11-28',
    place: 'Innovation Lab',
    price: 12,
    imageUrl: 'assets/angular.svg',
    description:
      'Build reactive UIs with signal(), computed() and effects, and learn when to reach for signals instead of RxJS.',
  },
  {
    id: 3,
    title: 'Designing Accessible Interfaces',
    category: 'Talk',
    date: '2026-12-05',
    place: 'Main Auditorium',
    price: 0,
    imageUrl: 'assets/accessibility.svg',
    description:
      'A practical talk on keyboard navigation, semantic HTML, contrast and testing inclusive components.',
  },
  {
    id: 4,
    title: 'From Idea to Open Source',
    category: 'Talk',
    date: '2026-12-12',
    place: 'Online',
    price: 5,
    imageUrl: 'assets/opensource.svg',
    description:
      'Maintainers share how to structure a project, write a welcoming README and grow a healthy contributor community.',
  },
  {
    id: 5,
    title: 'Student Coffee & Code Meetup',
    category: 'Meetup',
    date: '2026-12-19',
    place: 'Student Lounge',
    price: 0,
    imageUrl: 'assets/meetup.svg',
    description:
      'Casual evening to meet fellow students, swap project ideas and get help with assignments over coffee.',
  },
  {
    id: 6,
    title: 'Career Fair Preparation',
    category: 'Meetup',
    date: '2027-01-16',
    place: 'Library Hall',
    price: 8,
    imageUrl: 'assets/career.svg',
    description:
      'CV clinics, mock interviews and conversations with alumni working in product and engineering teams.',
  },
  {
    id: 7,
    title: 'Campus Mini-Hackathon',
    category: 'Competition',
    date: '2027-01-30',
    place: 'Innovation Lab',
    price: 10,
    imageUrl: 'assets/hackathon.svg',
    description:
      'Form a team, build a working prototype in 24 hours and pitch it to a panel of local developers.',
  },
  {
    id: 8,
    title: 'Winter indoor tournament',
    category: 'Sport',
    date: '2027-02-06',
    place: 'Sports Center',
    price: 4,
    imageUrl: 'assets/sport.svg',
    description:
      'Friendly team tournament open to all skill levels, with snacks and a trophy for the winning squad.',
  },
];

const CATEGORIES = ['All', 'Workshop', 'Talk', 'Meetup', 'Competition', 'Sport'];

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  protected readonly events = signal<Event[]>(EVENTS);
  protected readonly categories = CATEGORIES;
  protected readonly selectedCategory = signal('All');
  protected readonly favorites = signal<number[]>([]);
  protected readonly favoritesOnly = signal(false);

  protected readonly favoritesCount = computed(() => this.favorites().length);

  protected readonly filteredEvents = computed(() => {
    const category = this.selectedCategory();
    const onlyFavorites = this.favoritesOnly();
    const favoriteIds = this.favorites();

    return this.events().filter((event) => {
      const matchesCategory = category === 'All' || event.category === category;
      const matchesFavorites = !onlyFavorites || favoriteIds.includes(event.id);
      return matchesCategory && matchesFavorites;
    });
  });

  protected selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  protected toggleFavoritesOnly(): void {
    this.favoritesOnly.update((value) => !value);
  }

  protected toggleFavorite(event: Event): void {
    this.favorites.update((ids) =>
      ids.includes(event.id) ? ids.filter((id) => id !== event.id) : [...ids, event.id],
    );
  }
}
