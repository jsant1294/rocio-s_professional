'use client'

import { motion } from 'framer-motion'
import { Briefcase, User, Zap, Users } from 'lucide-react'
import { useSiteCopy } from '../i18n/LocaleProvider'

const serviceIcons = {
  executive: Briefcase,
  corporate: Users,
  women: Zap,
  personal: User,
}

type ServiceItem = {
  id: keyof typeof serviceIcons
  title: string
  description: string
  price: string
  features: readonly string[]
}

function ServiceCard({ service, learnMore }: { service: ServiceItem; learnMore: string }) {
  const Icon = serviceIcons[service.id]

  return (
    <motion.div
      className="luxe-card rounded-[1.5rem] p-8 transition-all h-full flex flex-col"
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Icon */}
      <div className="w-12 h-12 rounded-full border border-[#b38a57]/40 bg-[#2a1a15] flex items-center justify-center mb-6 flex-shrink-0">
        <Icon size={22} className="text-[#d4b07d]" />
      </div>

      {/* Title & Description */}
      <h3 className="font-display text-xl mb-3 text-[#f4ece2]">
        {service.title}
      </h3>
      <p className="text-white/65 text-sm mb-6 flex-grow">
        {service.description}
      </p>

      {/* Price */}
      <p className="font-display text-2xl text-[#d4b07d] mb-6">
        {service.price}
      </p>

      {/* Features */}
      <ul className="space-y-3 mb-6">
        {service.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2 text-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-[#b38a57] mt-2 flex-shrink-0" />
            <span className="text-white/72">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button className="w-full mt-auto luxe-button-secondary py-3">
        {learnMore}
      </button>
    </motion.div>
  )
}

export function Services() {
  const copy = useSiteCopy().services

  return (
    <section id="services" className="luxe-section py-24 px-4 sm:px-6 lg:px-8">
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

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {copy.items.map((service) => (
            <ServiceCard key={service.id} service={service} learnMore={copy.learnMore} />
          ))}
        </div>
      </div>
    </section>
  )
}
