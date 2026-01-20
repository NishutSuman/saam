import { HiAcademicCap, HiHeart, HiLightBulb, HiUsers, HiGlobe, HiStar, HiDocumentText, HiCheckCircle } from 'react-icons/hi';
import siteConfig from '../config/siteConfig';

const milestones = [
  { year: '1990', title: 'School Founded', description: 'SSVM Mangalpur was established with a vision for excellence.' },
  { year: '2010', title: 'Alumni Network Begins', description: 'Former students started informal gatherings and connections.' },
  { year: '2020', title: 'Association Formed', description: 'Official alumni association was established with a formal structure.' },
  { year: '2024', title: 'Digital Presence', description: 'Launched online platform to connect alumni worldwide.' },
];

const values = [
  {
    icon: HiHeart,
    title: 'Connection',
    description: 'Fostering meaningful relationships among alumni across generations.',
  },
  {
    icon: HiLightBulb,
    title: 'Growth',
    description: 'Supporting personal and professional development of our members.',
  },
  {
    icon: HiUsers,
    title: 'Community',
    description: 'Building a supportive network that feels like family.',
  },
  {
    icon: HiGlobe,
    title: 'Impact',
    description: 'Making positive contributions to society and our alma mater.',
  },
];

const objectives = [
  'To establish and nurture a spirit of fraternity, unity, and cooperation among former students of SSVM, Mangalpur, regardless of their graduation year, geographic location, or professional background.',
  'To provide a structured and organized platform for alumni to stay engaged with the school and with one another through events, reunions, digital channels, and collaborative projects.',
  'To actively support the academic, infrastructural, and extracurricular development of SSVM, Mangalpur by contributing resources, expertise, and guidance.',
  'To encourage and facilitate mentoring of current students by alumni, helping them navigate academic, career, and personal challenges.',
  'To create a batch-wise representation system that ensures inclusive participation and effective communication within the alumni community.',
  'To promote social welfare activities by participating in charitable, educational, and community development initiatives.',
  'To facilitate the sharing of knowledge, experience, and professional networks for the mutual benefit of all members.',
  'To uphold the values of transparency, integrity, and inclusiveness in all organizational activities and decisions.',
  'To act as a unifying body that preserves and celebrates the legacy of SSVM, Mangalpur while inspiring future generations of students.',
];

export default function About() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/5 to-transparent dark:from-blue-600/20 dark:via-purple-600/10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <HiAcademicCap className="text-blue-500" />
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Our Story
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-custom mb-6">
              About <span className="gradient-text">Us</span>
            </h1>
            <p className="text-lg text-secondary-custom">
              {siteConfig.name} is a community united by shared memories, values,
              and a commitment to supporting each other and our alma mater.
            </p>
          </div>
        </div>
      </section>

      {/* Logo Section */}
      <section className="section bg-secondary-custom">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="section-title">
                Our <span className="gradient-text">Identity</span>
              </h2>
              <p className="section-subtitle">
                The symbol that represents our alumni community
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              {/* Logo Display */}
              <div className="flex-shrink-0">
                <div className="w-48 h-48 md:w-56 md:h-56 rounded-2xl bg-white dark:bg-gray-800 shadow-xl flex items-center justify-center p-6 border border-gray-200 dark:border-gray-700">
                  <img
                    src={siteConfig.logo}
                    alt={`${siteConfig.name} Logo`}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* Logo Description */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-primary-custom mb-4">
                  {siteConfig.name}
                </h3>
                <p className="text-secondary-custom mb-4">
                  Our logo represents the unity, strength, and shared heritage of all SSVM Mangalpur alumni.
                  It symbolizes our commitment to staying connected, supporting our alma mater, and building
                  a stronger community together.
                </p>
                <p className="text-secondary-custom">
                  The design embodies our core values of excellence, tradition, and progress - reflecting
                  the journey from our school days to our achievements in the wider world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card">
              <div className="w-14 h-14 rounded-xl bg-purple-500/10 flex items-center justify-center mb-6">
                <HiLightBulb className="w-7 h-7 text-purple-500" />
              </div>
              <h2 className="text-2xl font-bold text-primary-custom mb-4">Our Vision</h2>
              <p className="text-secondary-custom">
                To build a united, inclusive, and progressive alumni community that serves as a
                lasting bridge between the past and present of SSVM, Mangalpur. We envision a
                network where every former student, regardless of batch or background, feels
                valued, connected, and empowered to contribute toward the growth and legacy of
                our alma mater.
              </p>
            </div>
            <div className="card">
              <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6">
                <HiStar className="w-7 h-7 text-blue-500" />
              </div>
              <h2 className="text-2xl font-bold text-primary-custom mb-4">Our Mission</h2>
              <p className="text-secondary-custom">
                The mission of the Association is to bring together all alumni of SSVM, Mangalpur,
                under one unified platform; to foster meaningful connections, support one another
                in personal and professional endeavors, and contribute constructively to the
                development of the school and the broader community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section bg-secondary-custom">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">
              Our <span className="gradient-text">Values</span>
            </h2>
            <p className="section-subtitle">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="card text-center group">
                <div className="w-16 h-16 mx-auto rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <value.icon className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-lg font-semibold text-primary-custom mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-secondary-custom">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="section-title">
                Our <span className="gradient-text">Objectives</span>
              </h2>
              <p className="section-subtitle">
                We are committed to achieving meaningful goals that benefit our members,
                current students, and the broader community.
              </p>
            </div>

            {/* First 8 objectives in 2 columns */}
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              {objectives.slice(0, 8).map((objective, index) => (
                <div
                  key={index}
                  className="card flex items-start gap-4 hover:border-blue-500/50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <p className="text-secondary-custom flex-1 pt-1">{objective}</p>
                </div>
              ))}
            </div>

            {/* Last objective centered */}
            {objectives.length > 8 && (
              <div className="max-w-xl mx-auto">
                <div className="card flex items-start gap-4 hover:border-blue-500/50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                    9
                  </div>
                  <p className="text-secondary-custom flex-1 pt-1">{objectives[8]}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* By-Laws Section */}
      <section className="section bg-secondary-custom">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="section-title">
                Our <span className="gradient-text">By-Laws</span>
              </h2>
              <p className="section-subtitle">
                The governing rules and regulations of our association
              </p>
            </div>

            <div className="card">
              <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <HiDocumentText className="w-10 h-10 md:w-12 md:h-12 text-blue-500" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-bold text-primary-custom mb-3">
                    Association By-Laws & Constitution
                  </h3>
                  <p className="text-secondary-custom mb-4">
                    Our by-laws outline the organizational structure, membership guidelines,
                    election procedures, and operational rules that govern the SSVM Alumni
                    Association of Mangalpur. These documents ensure transparency, fairness,
                    and proper functioning of all association activities.
                  </p>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                    >
                      <HiDocumentText className="w-5 h-5" />
                      View By-Laws
                    </a>
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-500 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium rounded-lg transition-colors"
                    >
                      Download PDF
                    </a>
                  </div>
                </div>
              </div>

              {/* Key Highlights */}
              <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-lg font-semibold text-primary-custom mb-4">Key Highlights</h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    'Open membership for all SSVM alumni',
                    'Democratic election of office bearers',
                    'Annual general body meetings',
                    'Transparent financial management',
                    'Batch-wise representation system',
                    'Grievance redressal mechanism',
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <HiCheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-secondary-custom">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">
              Our <span className="gradient-text">Journey</span>
            </h2>
            <p className="section-subtitle">
              Key milestones in our history
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                    {milestone.year.slice(-2)}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 flex-1 bg-gradient-to-b from-blue-500 to-purple-500 mt-2" />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <span className="text-sm font-medium text-blue-500">{milestone.year}</span>
                  <h3 className="text-lg font-semibold text-primary-custom mt-1 mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-secondary-custom">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
