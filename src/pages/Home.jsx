import { Link } from 'react-router-dom';
import { HiArrowRight, HiCalendar, HiUserGroup, HiNewspaper, HiAcademicCap, HiPhotograph, HiChatAlt2 } from 'react-icons/hi';
import HeroSection from '../components/HeroSection';
import AlumniMarquee from '../components/AlumniMarquee';
import siteConfig from '../config/siteConfig';
import siteData from '../data/siteData.json';

// Get data from JSON
const { officeBearers, featuredAlumni, upcomingEvents, quickStats } = siteData;
const president = officeBearers.executiveCommittee.find(m => m.position === 'President');
const secretary = officeBearers.executiveCommittee.find(m => m.position === 'General Secretary');

// Stats config with icons
const statsConfig = [
  { id: 1, value: quickStats.alumniCount, label: 'Alumni Members', icon: HiUserGroup, color: 'blue' },
  { id: 2, value: quickStats.batchCount, label: 'Batches', icon: HiAcademicCap, color: 'purple' },
  { id: 3, value: quickStats.eventsCount, label: 'Events Organized', icon: HiCalendar, color: 'green' },
  { id: 4, value: quickStats.photosCount, label: 'Gallery Photos', icon: HiPhotograph, color: 'orange' },
];

// SVG Pattern Component
const DotPattern = ({ id = "dot-pattern" }) => (
  <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id={id} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="10" cy="10" r="1" className="fill-gray-400/50 dark:fill-gray-500/30" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
);

const GridPattern = ({ id = "grid-pattern" }) => (
  <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id={id} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" strokeWidth="0.5" className="stroke-blue-400/30 dark:stroke-blue-500/20" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
);

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <HeroSection />

      {/* Alumni Marquee Section */}
      <AlumniMarquee />

      {/* Quick Stats Section */}
      <section className="py-16 bg-secondary-custom relative overflow-hidden">
        <DotPattern id="stats-dot-pattern" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-blue-500/5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {statsConfig.map((stat) => (
              <div
                key={stat.id}
                className="text-center group"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-${stat.color}-500/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className={`w-8 h-8 text-${stat.color}-500`} />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-primary-custom mb-1">
                  {stat.value}
                </h3>
                <p className="text-sm text-secondary-custom">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Messages Section */}
      <section className="section relative overflow-hidden">
        <GridPattern id="messages-grid-pattern" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <HiChatAlt2 className="text-blue-500" />
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                From Our Leaders
              </span>
            </div>
            <h2 className="section-title">
              Messages from <span className="gradient-text">Leadership</span>
            </h2>
            <p className="section-subtitle">
              Words of inspiration from our dedicated office bearers
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* President's Message */}
            {president && (
              <div className="card relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/10 to-transparent rounded-bl-full" />
                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                      {president.image ? (
                        <img
                          src={president.image}
                          alt={president.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-2xl font-bold text-white">
                          {president.name.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-primary-custom group-hover:text-blue-500 transition-colors">
                        {president.name}
                      </h3>
                      <p className="text-sm text-blue-500">{president.position}</p>
                      <p className="text-xs text-muted-custom">Batch of {president.batch}</p>
                    </div>
                  </div>
                  <blockquote className="text-secondary-custom italic border-l-4 border-blue-500 pl-4">
                    "{president.message || `It gives me immense pleasure to welcome you to ${siteConfig.name}. Our association is built on the foundation of shared memories, mutual support, and a commitment to giving back to our alma mater.`}"
                  </blockquote>
                </div>
              </div>
            )}

            {/* Secretary's Message */}
            {secretary && (
              <div className="card relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-bl-full" />
                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                      {secretary.image ? (
                        <img
                          src={secretary.image}
                          alt={secretary.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-2xl font-bold text-white">
                          {secretary.name.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-primary-custom group-hover:text-purple-500 transition-colors">
                        {secretary.name}
                      </h3>
                      <p className="text-sm text-purple-500">{secretary.position}</p>
                      <p className="text-xs text-muted-custom">Batch of {secretary.batch}</p>
                    </div>
                  </div>
                  <blockquote className="text-secondary-custom italic border-l-4 border-purple-500 pl-4">
                    "{secretary.message || `Welcome to our growing community! As your Secretary, I'm committed to keeping you informed about all our activities, events, and initiatives.`}"
                  </blockquote>
                </div>
              </div>
            )}
          </div>

          <div className="text-center mt-8">
            <Link to="/office-bearers" className="btn-secondary inline-flex items-center gap-2">
              Meet Our Team
              <HiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="section bg-secondary-custom">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-custom mb-6">
                About <span className="gradient-text">Us</span>
              </h2>
              <p className="text-secondary-custom mb-6">
                {siteConfig.name} is a community of passionate individuals who share a common bond -
                our alma mater. We are dedicated to fostering lifelong connections, supporting current
                students, and giving back to the institution that shaped us.
              </p>
              <p className="text-secondary-custom mb-8">
                Through various initiatives, events, and mentorship programs, we strive to create
                meaningful impact while celebrating the legacy of our school.
              </p>
              <Link to="/about" className="btn-primary inline-flex items-center gap-2">
                Learn More About Us
                <HiArrowRight />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card text-center py-8">
                <HiUserGroup className="w-10 h-10 mx-auto mb-4 text-blue-500" />
                <h3 className="text-xl font-bold text-primary-custom mb-2">Strong Network</h3>
                <p className="text-sm text-secondary-custom">Connected alumni worldwide</p>
              </div>
              <div className="card text-center py-8">
                <HiCalendar className="w-10 h-10 mx-auto mb-4 text-purple-500" />
                <h3 className="text-xl font-bold text-primary-custom mb-2">Regular Events</h3>
                <p className="text-sm text-secondary-custom">Reunions & gatherings</p>
              </div>
              <div className="card text-center py-8">
                <HiNewspaper className="w-10 h-10 mx-auto mb-4 text-green-500" />
                <h3 className="text-xl font-bold text-primary-custom mb-2">Stay Updated</h3>
                <p className="text-sm text-secondary-custom">News & announcements</p>
              </div>
              <div className="card text-center py-8">
                <svg className="w-10 h-10 mx-auto mb-4 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0z" />
                </svg>
                <h3 className="text-xl font-bold text-primary-custom mb-2">Mentorship</h3>
                <p className="text-sm text-secondary-custom">Guide the next generation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">
              Upcoming <span className="gradient-text">Events</span>
            </h2>
            <p className="section-subtitle">
              Stay connected with our community through exciting events and gatherings
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="card group">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-blue-500/10">
                    <HiCalendar className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue-500">
                      {new Date(event.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                    <p className="text-xs text-muted-custom">{event.location}</p>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-primary-custom mb-2 group-hover:text-blue-500 transition-colors">
                  {event.title}
                </h3>
                <p className="text-sm text-secondary-custom">
                  {event.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/events" className="btn-secondary inline-flex items-center gap-2">
              View All Events
              <HiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Alumni Section */}
      <section className="section bg-secondary-custom relative overflow-hidden">
        <DotPattern id="alumni-dot-pattern" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="section-title">
              Featured <span className="gradient-text">Alumni</span>
            </h2>
            <p className="section-subtitle">
              Meet some of our distinguished alumni making an impact in their fields
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {featuredAlumni.map((member) => (
              <div key={member.id} className="card text-center group">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center overflow-hidden">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl font-bold text-white">
                      {member.name.charAt(0)}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-primary-custom mb-1 group-hover:text-blue-500 transition-colors">
                  {member.name}
                </h3>
                <p className="text-sm text-blue-500 mb-1">Batch of {member.batch}</p>
                <p className="text-sm text-secondary-custom">{member.role}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/members" className="btn-secondary inline-flex items-center gap-2">
              View All Members
              <HiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-8 md:p-12">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Reconnect?
              </h2>
              <p className="text-lg text-white/80 mb-8">
                Join our growing community of alumni and be part of something special.
                Stay connected, make new memories, and give back to your alma mater.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Get in Touch
                </Link>
                <Link
                  to="/gallery"
                  className="px-6 py-3 bg-transparent text-white font-semibold rounded-lg border-2 border-white hover:bg-white/10 transition-colors"
                >
                  View Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
