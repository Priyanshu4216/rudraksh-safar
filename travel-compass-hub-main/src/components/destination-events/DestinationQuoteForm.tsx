import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { EVENT_OPTIONS, WHATSAPP_NUMBER } from './DestinationEventsShell';
import { trackDestinationEvent } from '@/lib/analytics';

interface DestinationQuoteFormProps {
  id?: string;
  heading?: string;
  defaultEvent?: string;
  defaultPlace?: string;
  originCity?: string;
}

export const DestinationQuoteForm: React.FC<DestinationQuoteFormProps> = ({
  id = 'plan',
  heading = 'Get your free event plan',
  defaultEvent = 'Wedding',
  defaultPlace = '',
  originCity = '',
}) => {
  const { pathname } = useLocation();
  const [name, setName] = useState('');
  const [eventType, setEventType] = useState(defaultEvent);
  const [place, setPlace] = useState(defaultPlace);
  const [guests, setGuests] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (defaultPlace) setPlace(defaultPlace);
  }, [defaultPlace]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const guestCount = Number(guests);
    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }
    if (!Number.isFinite(guestCount) || guestCount < 1) {
      setError('Please enter a valid guest count (at least 1).');
      return;
    }
    setError('');

    trackDestinationEvent('de_form_submit', pathname, {
      event_type: eventType,
      has_place: place.trim() ? 'yes' : 'no',
    });

    const fromPart = originCity ? ` from ${originCity}` : '';
    const text = `Hi Rudraksh Safar! I'm ${cleanName}${fromPart}. Event: ${eventType}. Place: ${place.trim() || 'not decided'}. Guests: ${guestCount}.`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id={id} className="de-plan">
      <h2>{heading}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label>
          Your name
          <input
            name="n"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
          />
        </label>
        <label>
          Event
          <select
            name="e"
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
          >
            {EVENT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
        <label>
          Dream place
          <input
            name="p"
            id="dream"
            placeholder="Udaipur, Goa, not sure yet"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
          />
        </label>
        <label>
          Guests
          <input
            name="g"
            type="number"
            min={1}
            required
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            placeholder="e.g. 120"
          />
        </label>
        {error && (
          <p role="alert" style={{ color: '#990f4b', fontWeight: 600 }}>
            {error}
          </p>
        )}
        <button className="de-btn" type="submit">
          Send on WhatsApp
        </button>
        <p className="de-note">
          <small>Your details open in WhatsApp. Nothing is sent until you press send there.</small>
        </p>
      </form>
    </section>
  );
};
