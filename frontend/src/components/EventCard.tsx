import type { Event } from '../types/event';
import { TicketCounter } from './TicketCounter';

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <div className="event-card">
      <div className="event-card-header">
        <h3>{event.title}</h3>
        <span className="event-category">{event.category}</span>
      </div>
      <div className="event-card-body">
        <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
        <p><strong>Venue:</strong> {event.location}</p>
        <p><strong>Price:</strong> {event.price === 0 ? 'Free' : `$${event.price}`}</p>
      </div>
      <TicketCounter eventTitle={event.title} maxTickets={event.availableTickets} />
    </div>
  );
}
