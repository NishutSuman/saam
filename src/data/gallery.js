// Sample gallery data - Replace with actual images later
export const galleryItems = [
  {
    id: 1,
    title: 'Annual Meet 2024',
    category: 'Events',
    image: null,
    thumbnail: null,
    description: 'Memories from our annual alumni gathering',
  },
  {
    id: 2,
    title: 'School Campus',
    category: 'Campus',
    image: null,
    thumbnail: null,
    description: 'Beautiful view of our alma mater',
  },
  {
    id: 3,
    title: 'Sports Day 2024',
    category: 'Sports',
    image: null,
    thumbnail: null,
    description: 'Cricket match between alumni teams',
  },
  {
    id: 4,
    title: 'Cultural Program',
    category: 'Events',
    image: null,
    thumbnail: null,
    description: 'Cultural performances by alumni',
  },
  {
    id: 5,
    title: 'Batch of 1995 Reunion',
    category: 'Reunion',
    image: null,
    thumbnail: null,
    description: 'Silver jubilee celebration',
  },
  {
    id: 6,
    title: 'Award Ceremony',
    category: 'Events',
    image: null,
    thumbnail: null,
    description: 'Honoring distinguished alumni',
  },
  {
    id: 7,
    title: 'Workshop Session',
    category: 'Workshop',
    image: null,
    thumbnail: null,
    description: 'Career guidance workshop',
  },
  {
    id: 8,
    title: 'Group Photo 2024',
    category: 'Events',
    image: null,
    thumbnail: null,
    description: 'All attendees at annual meet',
  },
  {
    id: 9,
    title: 'Football Match',
    category: 'Sports',
    image: null,
    thumbnail: null,
    description: 'Friendly football match',
  },
  {
    id: 10,
    title: 'Campus Tour',
    category: 'Campus',
    image: null,
    thumbnail: null,
    description: 'Alumni revisiting classrooms',
  },
  {
    id: 11,
    title: 'Networking Session',
    category: 'Events',
    image: null,
    thumbnail: null,
    description: 'Alumni connecting over coffee',
  },
  {
    id: 12,
    title: 'Batch of 2000 Reunion',
    category: 'Reunion',
    image: null,
    thumbnail: null,
    description: '25 years celebration',
  },
];

export const galleryCategories = ['All', 'Events', 'Reunion', 'Sports', 'Campus', 'Workshop'];

export const getGalleryByCategory = (category) => {
  if (category === 'All') return galleryItems;
  return galleryItems.filter(item => item.category === category);
};
