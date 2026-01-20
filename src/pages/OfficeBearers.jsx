import { HiUserGroup, HiMail, HiPhone } from 'react-icons/hi';
import siteData from '../data/siteData.json';
import siteConfig from '../config/siteConfig';

const { officeBearers } = siteData;
const executiveCommittee = officeBearers.executiveCommittee;
const otherMembers = officeBearers.otherMembers;

const OfficeBearerCard = ({ member, featured = false }) => {
  return (
    <div className={`card text-center group ${featured ? 'lg:col-span-1' : ''}`}>
      {/* Avatar */}
      <div className={`mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center overflow-hidden ${
        featured ? 'w-32 h-32' : 'w-24 h-24'
      }`}>
        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        ) : (
          <span className={`font-bold text-white ${featured ? 'text-4xl' : 'text-3xl'}`}>
            {member.name.charAt(0)}
          </span>
        )}
      </div>

      {/* Position Badge */}
      <span className="inline-block px-4 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-500 to-purple-500 text-white mb-3">
        {member.position}
      </span>

      {/* Name */}
      <h3 className={`font-semibold text-primary-custom mb-1 group-hover:text-blue-500 transition-colors ${
        featured ? 'text-xl' : 'text-lg'
      }`}>
        {member.name}
      </h3>

      {/* Batch */}
      <p className="text-sm text-blue-500 mb-3">
        Batch of {member.batch}
      </p>

      {/* Bio */}
      <p className="text-sm text-secondary-custom mb-4 line-clamp-2">
        {member.bio}
      </p>

      {/* Contact */}
      <div className="flex items-center justify-center gap-3">
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            className="p-2 rounded-lg bg-tertiary-custom text-secondary-custom hover:bg-blue-500 hover:text-white transition-all"
            title="Send Email"
          >
            <HiMail className="w-5 h-5" />
          </a>
        )}
        {member.phone && (
          <a
            href={`tel:${member.phone}`}
            className="p-2 rounded-lg bg-tertiary-custom text-secondary-custom hover:bg-green-500 hover:text-white transition-all"
            title="Call"
          >
            <HiPhone className="w-5 h-5" />
          </a>
        )}
      </div>
    </div>
  );
};

export default function OfficeBearers() {
  // Get President (first member)
  const president = executiveCommittee[0];
  // Get other executive members
  const otherExecutive = executiveCommittee.slice(1);

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/5 to-transparent dark:from-blue-600/20 dark:via-purple-600/10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <HiUserGroup className="text-blue-500" />
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Leadership Team
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-custom mb-6">
              Office <span className="gradient-text">Bearers</span>
            </h1>
            <p className="text-lg text-secondary-custom">
              Meet the dedicated individuals leading our association and driving our mission forward.
            </p>
          </div>
        </div>
      </section>

      {/* President Section */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <OfficeBearerCard member={president} featured />
          </div>
        </div>
      </section>

      {/* Executive Committee */}
      <section className="section bg-secondary-custom">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">
              Executive <span className="gradient-text">Committee</span>
            </h2>
            <p className="section-subtitle">
              The core team managing day-to-day operations
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherExecutive.map((member) => (
              <OfficeBearerCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Other Committee Members */}
      {otherMembers.length > 0 && (
        <section className="section">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="section-title">
                Committee <span className="gradient-text">Members</span>
              </h2>
              <p className="section-subtitle">
                Supporting members who make our events and initiatives possible
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherMembers.map((member) => (
                <OfficeBearerCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Message from President */}
      <section className="section bg-secondary-custom">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="card">
              <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
                {/* President Avatar */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                  {president.image ? (
                    <img
                      src={president.image}
                      alt={president.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl font-bold text-white">
                      {president.name.charAt(0)}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div>
                  <h3 className="text-xl font-semibold text-primary-custom mb-2">
                    Message from the President
                  </h3>
                  <p className="text-secondary-custom mb-4">
                    "It gives me immense pleasure to welcome you to {siteConfig.name}.
                    Our association is built on the foundation of shared memories, mutual support,
                    and a commitment to giving back to our alma mater. Together, we are creating
                    a vibrant community that connects generations of alumni and supports the
                    growth of current students. I invite you to actively participate in our
                    events and initiatives."
                  </p>
                  <p className="font-semibold text-primary-custom">
                    {president.name}
                  </p>
                  <p className="text-sm text-blue-500">
                    {president.position}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-custom mb-4">
              Want to Contribute?
            </h2>
            <p className="text-secondary-custom mb-6">
              We're always looking for passionate alumni who want to contribute to our community.
              If you're interested in joining our committee, reach out to us!
            </p>
            <a
              href="/contact"
              className="btn-primary inline-block"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
