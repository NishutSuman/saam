import { useState } from 'react';
import { HiCalendar } from 'react-icons/hi';
import EventCard from '../components/EventCard';
import { events, categories, getUpcomingEvents, getPastEvents } from '../data/events';

export default function Events() {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [activeCategory, setActiveCategory] = useState('All');

  const upcomingEvents = getUpcomingEvents();
  const pastEvents = getPastEvents();

  const currentEvents = activeTab === 'upcoming' ? upcomingEvents : pastEvents;
  const filteredEvents = activeCategory === 'All'
    ? currentEvents
    : currentEvents.filter(event => event.category === activeCategory);

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/5 to-transparent dark:from-blue-600/20 dark:via-purple-600/10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <HiCalendar className="text-blue-500" />
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Stay Connected
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-custom mb-6">
              Events & <span className="gradient-text">Gatherings</span>
            </h1>
            <p className="text-lg text-secondary-custom">
              Join us for reunions, workshops, and memorable moments with your fellow alumni.
            </p>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="section">
        <div className="container mx-auto px-4">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
                activeTab === 'upcoming'
                  ? 'bg-blue-600 text-white'
                  : 'bg-tertiary-custom text-secondary-custom hover:opacity-80'
              }`}
            >
              Upcoming Events ({upcomingEvents.length})
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
                activeTab === 'past'
                  ? 'bg-blue-600 text-white'
                  : 'bg-tertiary-custom text-secondary-custom hover:opacity-80'
              }`}
            >
              Past Events ({pastEvents.length})
            </button>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-blue-500/20 text-blue-500 border border-blue-500/30'
                    : 'bg-tertiary-custom text-secondary-custom hover:opacity-80'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <HiCalendar className="w-16 h-16 mx-auto text-muted-custom mb-4" />
              <h3 className="text-xl font-semibold text-primary-custom mb-2">
                No events found
              </h3>
              <p className="text-secondary-custom">
                {activeTab === 'upcoming'
                  ? 'Stay tuned for upcoming events!'
                  : 'No past events in this category.'}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-secondary-custom">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-custom mb-4">
              Want to Organize an Event?
            </h2>
            <p className="text-secondary-custom mb-6">
              Have an idea for a reunion or event? Get in touch with our team to make it happen!
            </p>
            <a
              href="/contact"
              className="btn-primary inline-block"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
