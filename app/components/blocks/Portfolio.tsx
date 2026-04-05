'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { X } from 'lucide-react'
import { useSiteCopy } from '../i18n/LocaleProvider'

const portfolioImages = [
  {
    id: 1,
    category: 'executive',
    src: '/images/portfolio/portfolio-01-ceo-portrait.jpg',
    fallbackSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop',
    title: 'CEO Portrait',
    description: 'Executive headshot for Fortune 500 company'
  },
  {
    id: 2,
    category: 'women',
    src: '/images/portfolio/portfolio-02-women-leader.jpg',
    fallbackSrc: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&h=600&fit=crop',
    title: 'Women Leader',
    description: 'Empowerment session for business owner'
  },
  {
    id: 3,
    category: 'corporate',
    src: '/images/portfolio/portfolio-03-team-portrait.jpg',
    fallbackSrc: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=600&fit=crop',
    title: 'Team Portrait',
    description: 'Corporate team headshots'
  },
  {
    id: 4,
    category: 'personal',
    src: '/images/portfolio/portfolio-04-personal-brand.jpg',
    fallbackSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop',
    title: 'Personal Brand',
    description: 'Entrepreneur branding session'
  },
  {
    id: 5,
    category: 'executive',
    src: '/images/portfolio/portfolio-05-professional-headshot.jpg',
    fallbackSrc: 'https://images.unsplash.com/photo-1519085360771-9852ef158dba?w=500&h=600&fit=crop',
    title: 'Professional Headshot',
    description: 'LinkedIn profile optimization'
  },
  {
    id: 6,
    category: 'women',
    src: '/images/portfolio/portfolio-06-board-member.jpg',
    fallbackSrc: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=600&fit=crop',
    title: 'Board Member',
    description: 'Corporate governance photography'
  },
]

export function Portfolio() {
  const copy = useSiteCopy().portfolio
  const [selectedImage, setSelectedImage] = useState<typeof portfolioImages[0] | null>(null)
  const [filter, setFilter] = useState('all')
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})
  const portfolioCategories = [
    { id: 'all', label: copy.categories.all },
    { id: 'executive', label: copy.categories.executive },
    { id: 'corporate', label: copy.categories.corporate },
    { id: 'women', label: copy.categories.women },
    { id: 'personal', label: copy.categories.personal },
  ]
  const localizedImages = portfolioImages.map((image, index) => ({
    ...image,
    title: copy.items[index].title,
    description: copy.items[index].description,
    displaySrc: failedImages[image.src] ? image.fallbackSrc : image.src,
  }))

  const filteredImages = filter === 'all'
    ? localizedImages
    : localizedImages.filter(img => img.category === filter)

  return (
    <section id="portfolio" className="luxe-section py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label justify-center mb-5">
            {copy.eyebrow}
          </p>
          <h2 className="mb-8">
            {copy.title}
          </h2>

          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {portfolioCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-[0.78rem] uppercase tracking-[0.14em] transition-all ${
                  filter === cat.id
                    ? 'bg-[#b38a57] text-[#120c09]'
                    : 'border border-[#b38a57]/25 bg-[#1a120f] text-white/68 hover:bg-[#251814]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
        >
          {filteredImages.map((image) => (
            <motion.div
              key={image.id}
              className="relative group cursor-pointer overflow-hidden rounded-[1.4rem] professional-shadow border border-[#b38a57]/15"
              onClick={() => setSelectedImage(image)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={image.displaySrc}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={() => {
                    setFailedImages((current) => ({
                      ...current,
                      [image.src]: true,
                    }))
                  }}
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/45 transition-colors duration-300 flex flex-col items-end justify-end p-5">
                  <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-right">
                    <h4 className="font-semibold text-[#f4ece2]">{image.title}</h4>
                    <p className="text-sm text-white/75">{image.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="relative max-w-2xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={failedImages[selectedImage.src] ? selectedImage.fallbackSrc : selectedImage.src}
              alt={selectedImage.title}
              className="w-full h-auto rounded-lg"
              onError={() => {
                setFailedImages((current) => ({
                  ...current,
                  [selectedImage.src]: true,
                }))
              }}
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-[#d4b07d] transition"
            >
              <X size={32} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
