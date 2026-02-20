import { useState } from 'react';

interface TicketCounterProps {
  eventTitle: string;
  maxTickets: number;
}

export function TicketCounter({ eventTitle, maxTickets }: TicketCounterProps) {
  const [selectedTickets, setSelectedTickets] = useState(0);

  const handleIncrement = () => {
    if (selectedTickets < maxTickets) {
      setSelectedTickets(selectedTickets + 1);
    }
  };

  const handleDecrement = () => {
    if (selectedTickets > 0) {
      setSelectedTickets(selectedTickets - 1);
    }
  };

  return (
    <div className="ticket-counter">
      <div className="counter-controls">
        <button
          onClick={handleDecrement}
          disabled={selectedTickets === 0}
          aria-label="Decrease ticket count"
        >
          −
        </button>
        <span className="count">{selectedTickets}</span>
        <button
          onClick={handleIncrement}
          disabled={selectedTickets >= maxTickets}
          aria-label="Increase ticket count"
        >
          +
        </button>
      </div>
      {selectedTickets > 0 && (
        <div className="selection-summary">
          {selectedTickets} ticket{selectedTickets !== 1 ? 's' : ''} selected for {eventTitle}
        </div>
      )}
    </div>
  );
}
