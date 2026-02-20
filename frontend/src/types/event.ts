/**
 * Event type definition
 * Represents a ticketed event in the system
 */
export interface Event {
    id: number;
    title: string;
    date: string;
    location: string;
    description: string;
    availableTickets: number;
    price: number;
    category: string;
}

/**
 * Event creation payload (for API requests)
 */
export type CreateEventInput = Omit<Event, 'id'>;

/**
 * Event update payload (for API requests)
 */
export type UpdateEventInput = Partial<Omit<Event, 'id'>>;

/**
 * Event response from API
 */
export type EventResponse = Event;

/**
 * Utility type guard to check if value is an Event
 */
export const isEvent = (value: unknown): value is Event => {
    return (
        typeof value === 'object' &&
        value !== null &&
        'id' in value &&
        'title' in value &&
        'date' in value &&
        'location' in value &&
        'description' in value &&
        'availableTickets' in value &&
        'price' in value
    );
};
