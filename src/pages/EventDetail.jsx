import { useParams, Link, useNavigate } from 'react-router-dom';
import { HiCalendar, HiLocationMarker, HiClock, HiArrowLeft, HiShare } from 'react-icons/hi';
import { getEventById } from '../data/events';

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = getEventById(id);

  if (!event) {
    return (
      <main className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary-custom mb-4">Event Not Found</h1>
          <p className="text-secondary-custom mb-6">
            The event you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/events" className="btn-primary inline-block">
            Back to Events
          </Link>
        </div>
      </main>
    );
  }

  const categoryColors = {
    Reunion: 'bg-blue-500/10 text-blue-500',
    Workshop: 'bg-purple-500/10 text-purple-500',
    Sports: 'bg-green-500/10 text-green-500',
    Fundraiser: 'bg-orange-500/10 text-orange-500',
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: event.title,
          text: event.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <main className="pt-20">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-4">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-secondary-custom hover:text-primary-custom transition-colors"
        >
          <HiArrowLeft />
          Back to Events
        </button>
      </div>

      {/* Hero Section */}
      <section className="relative py-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/5 to-transparent dark:from-blue-600/20 dark:via-purple-600/10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Category & Status */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${categoryColors[event.category] || 'bg-gray-500/10 text-gray-500'}`}>
                {event.category}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                event.isUpcoming
                  ? 'bg-green-500/10 text-green-500'
                  : 'bg-gray-500/10 text-gray-500'
              }`}>
                {event.isUpcoming ? 'Upcoming' : 'Past Event'}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-custom mb-6">
              {event.title}
            </h1>

            {/* Event Meta */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2 text-secondary-custom">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <HiCalendar className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-xs text-muted-custom">Date</p>
                  <p className="font-medium text-primary-custom">
                    {new Date(event.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-secondary-custom">
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <HiClock className="w-5 h-5 text-purple-500" />
                </div>
                <div>
                  <p className="text-xs text-muted-custom">Time</p>
                  <p className="font-medium text-primary-custom">{event.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-secondary-custom">
                <div className="p-2 rounded-lg bg-green-500/10">
                  <HiLocationMarker className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="text-xs text-muted-custom">Location</p>
                  <p className="font-medium text-primary-custom">{event.location}</p>
                </div>
              </div>
            </div>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-tertiary-custom text-secondary-custom hover:opacity-80 transition-colors"
            >
              <HiShare />
              Share Event
            </button>
          </div>
        </div>
      </section>

      {/* Event Content */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                {/* Event Image */}
                <div className="aspect-video rounded-2xl overflow-hidden mb-8 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                  {event.image ? (
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <HiCalendar className="w-24 h-24 text-blue-500/50" />
                  )}
                </div>

                {/* Description */}
                <div className="prose prose-lg max-w-none">
                  <h2 className="text-2xl font-bold text-primary-custom mb-4">About This Event</h2>
                  <p className="text-secondary-custom mb-6">{event.description}</p>

                  {event.fullDescription && (
                    <div className="text-secondary-custom whitespace-pre-line">
                      {event.fullDescription.split('\n').map((line, index) => {
                        if (line.startsWith('**') && line.endsWith('**')) {
                          return (
                            <h3 key={index} className="text-lg font-semibold text-primary-custom mt-6 mb-3">
                              {line.replace(/\*\*/g, '')}
                            </h3>
                          );
                        }
                        if (line.startsWith('- ')) {
                          return (
                            <li key={index} className="ml-4 text-secondary-custom">
                              {line.replace('- ', '')}
                            </li>
                          );
                        }
                        return line.trim() ? <p key={index} className="mb-2">{line}</p> : null;
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="card sticky top-24">
                  <h3 className="text-lg font-semibold text-primary-custom mb-4">
                    Event Details
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 pb-4 border-b border-custom">
                      <HiCalendar className="w-5 h-5 text-blue-500" />
                      <div>
                        <p className="text-xs text-muted-custom">Date</p>
                        <p className="text-sm font-medium text-primary-custom">
                          {new Date(event.date).toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 pb-4 border-b border-custom">
                      <HiClock className="w-5 h-5 text-purple-500" />
                      <div>
                        <p className="text-xs text-muted-custom">Time</p>
                        <p className="text-sm font-medium text-primary-custom">{event.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 pb-4 border-b border-custom">
                      <HiLocationMarker className="w-5 h-5 text-green-500" />
                      <div>
                        <p className="text-xs text-muted-custom">Venue</p>
                        <p className="text-sm font-medium text-primary-custom">{event.location}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-custom mb-2">Category</p>
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${categoryColors[event.category] || 'bg-gray-500/10 text-gray-500'}`}>
                        {event.category}
                      </span>
                    </div>
                  </div>

                  {event.isUpcoming && (
                    <button className="btn-primary w-full mt-6">
                      Register Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
