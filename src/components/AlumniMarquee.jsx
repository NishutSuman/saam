import siteData from '../data/siteData.json';

const { alumniMarquee } = siteData;

export default function AlumniMarquee() {
  const row1 = alumniMarquee?.row1 || [];
  const row2 = alumniMarquee?.row2 || [];

  const ProfileCard = ({ profile }) => (
    <div className="flex-shrink-0 mx-2 md:mx-3">
      <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full overflow-hidden border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500 hover:scale-110 transition-all duration-300 cursor-pointer shadow-md bg-white dark:bg-gray-800">
        {profile.image ? (
          <img
            src={profile.image}
            alt={profile.name || 'Alumni'}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
            <span className="text-white font-bold text-sm md:text-base lg:text-lg">
              {profile.name ? profile.name.charAt(0) : '?'}
            </span>
          </div>
        )}
      </div>
    </div>
  );

  if (row1.length === 0 && row2.length === 0) {
    return null;
  }

  return (
    <section className="py-12 md:py-16 bg-gray-50 dark:bg-slate-900 overflow-hidden">
      {/* Section Header */}
      <div className="container mx-auto px-4 mb-8 md:mb-10">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2 italic">
            Our Alumni Family
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
            Proud members of our growing community
          </p>
        </div>
      </div>

      {/* Marquee Container - Centered with max-width */}
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Row 1 - Scrolls Left */}
          <div className="relative mb-4 md:mb-6">
            <div className="marquee-wrapper overflow-hidden rounded-full">
              <div className="marquee-track flex animate-marquee-left py-2">
                {[...row1, ...row1].map((profile, index) => (
                  <ProfileCard key={`r1-${index}`} profile={profile} />
                ))}
              </div>
            </div>
            {/* Fade edges */}
            <div className="absolute inset-y-0 left-0 w-12 md:w-20 lg:w-28 bg-gradient-to-r from-gray-50 dark:from-slate-900 to-transparent pointer-events-none z-10" />
            <div className="absolute inset-y-0 right-0 w-12 md:w-20 lg:w-28 bg-gradient-to-l from-gray-50 dark:from-slate-900 to-transparent pointer-events-none z-10" />
          </div>

          {/* Row 2 - Scrolls Right */}
          <div className="relative">
            <div className="marquee-wrapper overflow-hidden rounded-full">
              <div className="marquee-track flex animate-marquee-right py-2">
                {[...row2, ...row2].map((profile, index) => (
                  <ProfileCard key={`r2-${index}`} profile={profile} />
                ))}
              </div>
            </div>
            {/* Fade edges */}
            <div className="absolute inset-y-0 left-0 w-12 md:w-20 lg:w-28 bg-gradient-to-r from-gray-50 dark:from-slate-900 to-transparent pointer-events-none z-10" />
            <div className="absolute inset-y-0 right-0 w-12 md:w-20 lg:w-28 bg-gradient-to-l from-gray-50 dark:from-slate-900 to-transparent pointer-events-none z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
