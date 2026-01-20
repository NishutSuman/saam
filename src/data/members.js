// Sample members data - Replace with actual data later
export const members = [
  {
    id: 1,
    name: 'Dr. Priya Sharma',
    batch: '1995',
    profession: 'Chief Medical Officer',
    location: 'Mumbai, India',
    image: null,
    bio: 'Dedicated healthcare professional with over 25 years of experience.',
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    batch: '2000',
    profession: 'Tech Entrepreneur',
    location: 'Bangalore, India',
    image: null,
    bio: 'Founder of multiple successful tech startups.',
  },
  {
    id: 3,
    name: 'Anita Verma',
    batch: '2005',
    profession: 'IAS Officer',
    location: 'Delhi, India',
    image: null,
    bio: 'Serving the nation through civil services.',
  },
  {
    id: 4,
    name: 'Vikram Singh',
    batch: '1998',
    profession: 'Senior Advocate',
    location: 'Chennai, India',
    image: null,
    bio: 'Practicing law at the High Court for 20+ years.',
  },
  {
    id: 5,
    name: 'Sunita Patel',
    batch: '2002',
    profession: 'Software Engineer',
    location: 'USA',
    image: null,
    bio: 'Working at a leading tech company in Silicon Valley.',
  },
  {
    id: 6,
    name: 'Amit Gupta',
    batch: '1996',
    profession: 'Chartered Accountant',
    location: 'Kolkata, India',
    image: null,
    bio: 'Partner at a renowned accounting firm.',
  },
  {
    id: 7,
    name: 'Neha Agarwal',
    batch: '2008',
    profession: 'Data Scientist',
    location: 'Hyderabad, India',
    image: null,
    bio: 'Leading AI/ML initiatives at a Fortune 500 company.',
  },
  {
    id: 8,
    name: 'Rahul Mehta',
    batch: '2003',
    profession: 'Investment Banker',
    location: 'Singapore',
    image: null,
    bio: 'Managing director at a global investment bank.',
  },
  {
    id: 9,
    name: 'Kavita Reddy',
    batch: '2010',
    profession: 'Doctor',
    location: 'Pune, India',
    image: null,
    bio: 'Specialized in pediatric care.',
  },
  {
    id: 10,
    name: 'Suresh Iyer',
    batch: '1999',
    profession: 'Professor',
    location: 'Mangalpur, India',
    image: null,
    bio: 'Teaching the next generation at our alma mater.',
  },
  {
    id: 11,
    name: 'Deepa Nair',
    batch: '2007',
    profession: 'Architect',
    location: 'Dubai, UAE',
    image: null,
    bio: 'Designing iconic buildings across the Middle East.',
  },
  {
    id: 12,
    name: 'Arun Saxena',
    batch: '2001',
    profession: 'Business Consultant',
    location: 'London, UK',
    image: null,
    bio: 'Helping Fortune 500 companies transform digitally.',
  },
];

export const batches = ['All', ...new Set(members.map(m => m.batch).sort((a, b) => b - a))];

export const getMembersByBatch = (batch) => {
  if (batch === 'All') return members;
  return members.filter(member => member.batch === batch);
};

export const searchMembers = (query) => {
  const lowercaseQuery = query.toLowerCase();
  return members.filter(member =>
    member.name.toLowerCase().includes(lowercaseQuery) ||
    member.batch.includes(lowercaseQuery) ||
    member.profession.toLowerCase().includes(lowercaseQuery) ||
    member.location.toLowerCase().includes(lowercaseQuery)
  );
};
