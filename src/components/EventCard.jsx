import { Link } from 'react-router-dom';
import { HiCalendar, HiLocationMarker, HiClock, HiArrowRight } from 'react-icons/hi';

export default function EventCard({ event }) {
  const categoryColors = {
    Reunion: 'bg-blue-500/10 text-blue-500',
    Workshop: 'bg-purple-500/10 text-purple-500',
    Sports: 'bg-green-500/10 text-green-500',
    Fundraiser: 'bg-orange-500/10 text-orange-500',
  };

  return (
    <div className="card group overflow-hidden">
      {/* Image Placeholder */}
      <div className="aspect-video rounded-lg overflow-hidden mb-4 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
        {event.image ? (
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <HiCalendar className="w-16 h-16 text-blue-500/50" />
        )}
      </div>

      {/* Category Badge */}
      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${categoryColors[event.category] || 'bg-gray-500/10 text-gray-500'}`}>
        {event.category}
      </span>

      {/* Title */}
      <h3 className="text-lg font-semibold text-primary-custom mb-3 group-hover:text-blue-500 transition-colors">
        {event.title}
      </h3>

      {/* Event Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-secondary-custom">
          <HiCalendar className="w-4 h-4 text-blue-500" />
          <span>
            {new Date(event.date).toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-secondary-custom">
          <HiClock className="w-4 h-4 text-blue-500" />
          <span>{event.time}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-secondary-custom">
          <HiLocationMarker className="w-4 h-4 text-blue-500" />
          <span>{event.location}</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-secondary-custom mb-4 line-clamp-2">
        {event.description}
      </p>

      {/* Action Button */}
      <Link
        to={`/events/${event.id}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-blue-500 hover:text-blue-600 transition-colors"
      >
        View Details
        <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}
