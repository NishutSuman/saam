import { useState, useMemo } from 'react';
import { HiUserGroup, HiSearch, HiLocationMarker, HiBriefcase } from 'react-icons/hi';
import { members, batches, getMembersByBatch, searchMembers } from '../data/members';

export default function Members() {
  const [activeBatch, setActiveBatch] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMembers = useMemo(() => {
    let result = getMembersByBatch(activeBatch);
    if (searchQuery.trim()) {
      result = searchMembers(searchQuery).filter(m =>
        activeBatch === 'All' || m.batch === activeBatch
      );
    }
    return result;
  }, [activeBatch, searchQuery]);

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
                Our Community
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-custom mb-6">
              Alumni <span className="gradient-text">Members</span>
            </h1>
            <p className="text-lg text-secondary-custom">
              Meet our vibrant community of alumni making an impact across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Members Section */}
      <section className="section">
        <div className="container mx-auto px-4">
          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            {/* Search */}
            <div className="relative flex-1">
              <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-custom" />
              <input
                type="text"
                placeholder="Search by name, batch, profession, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-tertiary-custom border border-custom text-primary-custom placeholder:text-muted-custom focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>

            {/* Batch Filter Dropdown */}
            <select
              value={activeBatch}
              onChange={(e) => setActiveBatch(e.target.value)}
              className="px-4 py-3 rounded-xl bg-tertiary-custom border border-custom text-primary-custom focus:outline-none focus:ring-2 focus:ring-blue-500/50 cursor-pointer"
            >
              {batches.map((batch) => (
                <option key={batch} value={batch}>
                  {batch === 'All' ? 'All Batches' : `Batch of ${batch}`}
                </option>
              ))}
            </select>
          </div>

          {/* Results Count */}
          <p className="text-secondary-custom mb-6">
            Showing {filteredMembers.length} member{filteredMembers.length !== 1 ? 's' : ''}
            {activeBatch !== 'All' && ` from batch ${activeBatch}`}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>

          {/* Members Grid */}
          {filteredMembers.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMembers.map((member) => (
                <div key={member.id} className="card text-center group">
                  {/* Avatar */}
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center overflow-hidden">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl font-bold text-white">
                        {member.name.charAt(0)}
                      </span>
                    )}
                  </div>

                  {/* Name */}
                  <h3 className="text-lg font-semibold text-primary-custom mb-1 group-hover:text-blue-500 transition-colors">
                    {member.name}
                  </h3>

                  {/* Batch */}
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-500 mb-3">
                    Batch of {member.batch}
                  </span>

                  {/* Profession */}
                  <div className="flex items-center justify-center gap-2 text-sm text-secondary-custom mb-2">
                    <HiBriefcase className="w-4 h-4 text-blue-500" />
                    <span>{member.profession}</span>
                  </div>

                  {/* Location */}
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-custom">
                    <HiLocationMarker className="w-4 h-4" />
                    <span>{member.location}</span>
                  </div>

                  {/* Bio */}
                  {member.bio && (
                    <p className="text-xs text-secondary-custom mt-3 line-clamp-2">
                      {member.bio}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <HiUserGroup className="w-16 h-16 mx-auto text-muted-custom mb-4" />
              <h3 className="text-xl font-semibold text-primary-custom mb-2">
                No members found
              </h3>
              <p className="text-secondary-custom">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Join CTA */}
      <section className="section bg-secondary-custom">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-custom mb-4">
              Not Listed Here?
            </h2>
            <p className="text-secondary-custom mb-6">
              If you're an alumnus of our school and want to be part of this community,
              reach out to us and get registered!
            </p>
            <a
              href="/contact"
              className="btn-primary inline-block"
            >
              Join Our Network
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
