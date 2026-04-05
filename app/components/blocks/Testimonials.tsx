'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { useSiteCopy } from '../i18n/LocaleProvider'

const testimonials = [
  {
    name: 'Margaret Chen',
    title: 'CEO, Tech Innovation Corp',
    quote: 'Rocio captured my professional essence perfectly. The headshots have transformed my LinkedIn presence and client perception.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
  },
  {
    name: 'Jessica Martinez',
    title: 'Founder, Women Leaders Initiative',
    quote: 'The empowerment session was transformative. I felt confident, celebrated, and the photos showcase the real me.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
  },
  {
    name: 'David Richardson',
    title: 'Senior Executive, Global Enterprises',
    quote: 'Professional, efficient, and delivered stunning results. The best investment I\'ve made in my personal brand.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop',
  },
  {
    name: 'Sarah Okonkwo',
    title: 'Managing Director, Strategic Partners',
    quote: 'These portraits have become my signature. Colleagues comment on how powerful and approachable I look.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop',
  },
]

export function Testimonials() {
  const copy = useSiteCopy().testimonials
  const localizedTestimonials = testimonials.map((testimonial, index) => ({
    ...testimonial,
    title: copy.items[index].title,
    quote: copy.items[index].quote,
  }))

  return (
    <section id="testimonials" className="luxe-section py-24 px-4 sm:px-6 lg:px-8">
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
          <h2 className="mb-4">
            {copy.title}
          </h2>
          <p className="text-white/68 text-lg max-w-2xl mx-auto">
            {copy.description}
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {localizedTestimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              className="luxe-card rounded-[1.4rem] p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-[#d4b07d] text-[#d4b07d]"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-white/68 italic mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="border-t border-[#b38a57]/20 pt-4 flex items-center gap-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-[#f4ece2]">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-white/52">
                    {testimonial.title}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
