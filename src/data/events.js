// Sample events data - Replace with actual data later
export const events = [
  {
    id: 1,
    title: 'Annual Alumni Meet 2025',
    date: '2025-03-15',
    time: '10:00 AM - 6:00 PM',
    location: 'School Campus, Mangalpur',
    category: 'Reunion',
    description: 'Join us for our biggest gathering of the year! Reconnect with old friends, meet new alumni, and celebrate our shared heritage.',
    fullDescription: `
      The Annual Alumni Meet is our flagship event that brings together alumni from all batches for a day of nostalgia, networking, and celebration.

      **Event Highlights:**
      - Welcome ceremony and registration
      - Campus tour with old and new facilities
      - Batch-wise photo sessions
      - Cultural performances by current students
      - Alumni recognition awards
      - Lunch and networking sessions
      - Evening cultural program and dinner

      **Who Should Attend:**
      All alumni, their families, and former faculty members are welcome to join this celebration.
    `,
    image: null,
    isUpcoming: true,
  },
  {
    id: 2,
    title: 'Career Guidance Workshop',
    date: '2025-02-20',
    time: '2:00 PM - 5:00 PM',
    location: 'Virtual (Zoom)',
    category: 'Workshop',
    description: 'Industry experts share insights with current students about career opportunities and professional development.',
    fullDescription: `
      A virtual workshop where successful alumni share their career journeys and provide guidance to current students and recent graduates.

      **Topics Covered:**
      - Career planning and goal setting
      - Industry trends and opportunities
      - Resume building and interview preparation
      - Networking and personal branding
      - Q&A session with alumni mentors

      **Speakers:**
      Distinguished alumni from various industries including IT, Healthcare, Education, and Business.
    `,
    image: null,
    isUpcoming: true,
  },
  {
    id: 3,
    title: 'Sports Day Reunion',
    date: '2025-04-10',
    time: '8:00 AM - 4:00 PM',
    location: 'School Sports Ground',
    category: 'Sports',
    description: 'Relive the sports day memories with fellow alumni. Participate in friendly matches and cheer for your batch!',
    fullDescription: `
      Get ready to dust off your sports shoes! The Sports Day Reunion brings back the competitive spirit and camaraderie of our school days.

      **Events:**
      - Cricket match (Alumni vs Current Students)
      - Football tournament
      - Badminton and Table Tennis
      - Track and field events
      - Tug of war
      - Award ceremony

      **What to Bring:**
      - Sports attire and comfortable shoes
      - Water bottle
      - Your competitive spirit!
    `,
    image: null,
    isUpcoming: true,
  },
  {
    id: 4,
    title: 'Scholarship Fund Gala',
    date: '2025-05-25',
    time: '7:00 PM - 10:00 PM',
    location: 'Grand Hotel, Mangalpur',
    category: 'Fundraiser',
    description: 'An elegant evening to raise funds for scholarships supporting deserving students from underprivileged backgrounds.',
    fullDescription: `
      Join us for an elegant evening dedicated to giving back. The Scholarship Fund Gala raises money to support deserving students who need financial assistance.

      **Evening Program:**
      - Welcome reception and cocktails
      - Keynote address by Chief Guest
      - Scholarship recipient stories
      - Live auction
      - Musical performances
      - Dinner and networking

      **Dress Code:** Formal attire
    `,
    image: null,
    isUpcoming: true,
  },
  {
    id: 5,
    title: 'Batch of 2000 Silver Jubilee',
    date: '2024-12-15',
    time: '11:00 AM - 8:00 PM',
    location: 'School Campus',
    category: 'Reunion',
    description: 'The Batch of 2000 celebrated their 25 years of passing out with a grand reunion at the school campus.',
    fullDescription: `
      A memorable celebration as the Batch of 2000 came together to mark 25 years since their graduation.

      **Highlights:**
      - Class photo recreation
      - Memory sharing sessions
      - Time capsule opening
      - Tribute to teachers
      - Dinner and dance
    `,
    image: null,
    isUpcoming: false,
  },
  {
    id: 6,
    title: 'Alumni Cricket Tournament 2024',
    date: '2024-11-20',
    time: '9:00 AM - 5:00 PM',
    location: 'District Sports Complex',
    category: 'Sports',
    description: 'An exciting cricket tournament that saw participation from 8 teams representing different batches.',
    fullDescription: `
      The Annual Alumni Cricket Tournament brought together cricket enthusiasts from various batches for a day of competitive cricket.

      **Tournament Results:**
      - Winner: Team 2005-2010
      - Runner-up: Team 1995-2000
      - Best Batsman: Rahul Sharma
      - Best Bowler: Amit Kumar
    `,
    image: null,
    isUpcoming: false,
  },
];

export const getEventById = (id) => events.find(event => event.id === parseInt(id));

export const getUpcomingEvents = () => events.filter(event => event.isUpcoming);

export const getPastEvents = () => events.filter(event => !event.isUpcoming);

export const getEventsByCategory = (category) => events.filter(event => event.category === category);

export const categories = ['All', 'Reunion', 'Workshop', 'Sports', 'Fundraiser'];
