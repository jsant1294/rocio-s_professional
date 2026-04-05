'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Calendar, Phone, Mail } from 'lucide-react'
import Link from 'next/link'
import { useSiteCopy } from '../i18n/LocaleProvider'

export function CTA() {
  const copy = useSiteCopy().cta

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[radial-gradient(circle_at_top,rgba(179,138,87,0.2),transparent_28%),linear-gradient(180deg,#120c09_0%,#090605_100%)] border-t border-[#b38a57]/18">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label justify-center mb-5">
            {copy.eyebrow}
          </p>
          <h2 className="text-white mb-4">
            {copy.title}
          </h2>
          <p className="text-white/72 text-lg max-w-2xl mx-auto">
            {copy.description}
          </p>
        </motion.div>

        {/* Contact Options */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <a
            href="tel:+17705551234"
            className="luxe-card rounded-[1.4rem] p-6 text-center transition-all group hover:-translate-y-1"
          >
            <Phone className="w-8 h-8 text-[#d4b07d] mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="text-white font-semibold mb-1">{copy.callUs}</h4>
            <p className="text-white/70 text-sm">(770) 555-1234</p>
          </a>

          <a
            href="mailto:professional@rociophotography.com"
            className="luxe-card rounded-[1.4rem] p-6 text-center transition-all group hover:-translate-y-1"
          >
            <Mail className="w-8 h-8 text-[#d4b07d] mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="text-white font-semibold mb-1">{copy.email}</h4>
            <p className="text-white/70 text-sm">professional@rociophotography.com</p>
          </a>

          <Link href="#services" className="luxe-card rounded-[1.4rem] p-6 text-center transition-all group hover:-translate-y-1">
            <Calendar className="w-8 h-8 text-[#d4b07d] mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <h4 className="text-white font-semibold mb-1">{copy.bookSession}</h4>
            <p className="text-white/70 text-sm">{copy.scheduleSession}</p>
          </Link>
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <button className="luxe-button">
            {copy.scheduleConsultation}
            <ArrowRight size={20} />
          </button>
          <Link href="/">
            <button className="luxe-button-secondary">
              {copy.backToMainSite}
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
