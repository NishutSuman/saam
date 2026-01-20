import { useState } from 'react';
import { HiPhotograph, HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { galleryItems, galleryCategories, getGalleryByCategory } from '../data/gallery';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredItems = getGalleryByCategory(activeCategory);

  const openLightbox = (item, index) => {
    setSelectedImage(item);
    setCurrentIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const goToPrevious = () => {
    const newIndex = currentIndex === 0 ? filteredItems.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
    setSelectedImage(filteredItems[newIndex]);
  };

  const goToNext = () => {
    const newIndex = currentIndex === filteredItems.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
    setSelectedImage(filteredItems[newIndex]);
  };

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (selectedImage) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goToPrevious();
      if (e.key === 'ArrowRight') goToNext();
    }
  };

  return (
    <main className="pt-20" onKeyDown={handleKeyDown} tabIndex={0}>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/5 to-transparent dark:from-blue-600/20 dark:via-purple-600/10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <HiPhotograph className="text-blue-500" />
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Memories
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-custom mb-6">
              Photo <span className="gradient-text">Gallery</span>
            </h1>
            <p className="text-lg text-secondary-custom">
              Relive the precious moments shared with our alumni community through these captured memories.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {galleryCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-tertiary-custom text-secondary-custom hover:opacity-80'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                onClick={() => openLightbox(item, index)}
                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer bg-gradient-to-br from-blue-500/20 to-purple-500/20"
              >
                {/* Image or Placeholder */}
                {item.image ? (
                  <img
                    src={item.thumbnail || item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <HiPhotograph className="w-16 h-16 text-blue-500/50" />
                  </div>
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-semibold text-sm mb-1">
                      {item.title}
                    </h3>
                    <p className="text-white/70 text-xs">
                      {item.category}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="text-center py-16">
              <HiPhotograph className="w-16 h-16 mx-auto text-muted-custom mb-4" />
              <h3 className="text-xl font-semibold text-primary-custom mb-2">
                No photos found
              </h3>
              <p className="text-secondary-custom">
                No photos available in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 text-white/70 hover:text-white transition-colors z-10"
          >
            <HiX className="w-8 h-8" />
          </button>

          {/* Navigation - Previous */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
            className="absolute left-4 p-2 text-white/70 hover:text-white transition-colors z-10"
          >
            <HiChevronLeft className="w-10 h-10" />
          </button>

          {/* Image Container */}
          <div
            className="max-w-4xl max-h-[80vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedImage.image ? (
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />
            ) : (
              <div className="w-96 h-96 bg-tertiary-custom rounded-lg flex items-center justify-center">
                <HiPhotograph className="w-24 h-24 text-blue-500/50" />
              </div>
            )}
            <div className="text-center mt-4">
              <h3 className="text-white font-semibold text-lg">
                {selectedImage.title}
              </h3>
              <p className="text-white/70 text-sm">
                {selectedImage.description}
              </p>
              <p className="text-white/50 text-xs mt-1">
                {currentIndex + 1} / {filteredItems.length}
              </p>
            </div>
          </div>

          {/* Navigation - Next */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            className="absolute right-4 p-2 text-white/70 hover:text-white transition-colors z-10"
          >
            <HiChevronRight className="w-10 h-10" />
          </button>
        </div>
      )}

      {/* Upload CTA */}
      <section className="section bg-secondary-custom">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-custom mb-4">
              Have Photos to Share?
            </h2>
            <p className="text-secondary-custom mb-6">
              We'd love to add your memories to our collection. Share your photos from events and reunions!
            </p>
            <a
              href="/contact"
              className="btn-primary inline-block"
            >
              Submit Photos
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
