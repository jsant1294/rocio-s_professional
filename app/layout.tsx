'use client'

import { ReactNode } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import { LocaleProvider, useLocale, useSiteCopy } from './components/i18n/LocaleProvider'
import './globals.css'

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Rocio Professional Portraits - Executive Headshots & Women Empowerment Sessions. Elevate your professional image."
        />
        <title>Professional Portraits | Rocio Photography Studio</title>
      </head>
      <body className="luxe-shell bg-primary-900 text-accent-neutral">
        <LocaleProvider>
          <LayoutShell>{children}</LayoutShell>
        </LocaleProvider>
      </body>
    </html>
  )
}

function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useLocale()
  const copy = useSiteCopy().layout.language

  return (
    <div className={`inline-flex items-center gap-1 rounded-full border border-[#b38a57]/30 bg-[#160f0d]/90 p-1 ${compact ? 'scale-[0.94]' : ''}`}>
      <button
        className={`rounded-full ${compact ? 'px-2.5 py-1 text-[0.62rem]' : 'px-3 py-1 text-[0.68rem]'} uppercase tracking-[0.18em] transition ${
          locale === 'en' ? 'bg-[#d4b07d] text-[#120c09]' : 'text-white/70'
        }`}
        onClick={() => setLocale('en')}
      >
        {copy.english}
      </button>
      <button
        className={`rounded-full ${compact ? 'px-2.5 py-1 text-[0.62rem]' : 'px-3 py-1 text-[0.68rem]'} uppercase tracking-[0.18em] transition ${
          locale === 'es' ? 'bg-[#d4b07d] text-[#120c09]' : 'text-white/70'
        }`}
        onClick={() => setLocale('es')}
      >
        {copy.spanish}
      </button>
    </div>
  )
}

function LayoutShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const copy = useSiteCopy()
  const navigation = [
    { href: '#services', label: copy.layout.nav.services },
    { href: '#portfolio', label: copy.layout.nav.portfolio },
    { href: '#process', label: copy.layout.nav.experience },
    { href: '#testimonials', label: copy.layout.nav.stories },
    { href: '#faq', label: copy.layout.nav.questions },
  ]

  return (
    <>
      {/* Header */}
        <header className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/35 backdrop-blur-xl">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex justify-between items-center gap-4 sm:gap-6">
            {/* Logo */}
            <div className="flex items-end gap-3">
              <Link href="/" className="font-display text-[1.55rem] leading-none tracking-[0.06em] text-[#e8cfaa] uppercase sm:text-[2rem] sm:tracking-[0.08em]">
                {copy.layout.studioWordmark}
              </Link>
              <span className="text-[0.55rem] font-medium text-[#c19a64] uppercase tracking-[0.28em] pb-1 sm:text-[0.7rem] sm:tracking-[0.35em]">
                {copy.layout.studioSubmark}
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden xl:flex gap-8 items-center">
              <LanguageToggle />
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="luxe-nav-link text-[0.76rem] uppercase tracking-[0.2em] text-[#e8ddcc]/78 hover:text-[#cba16c] transition"
                >
                  {item.label}
                </Link>
              ))}
              <button className="luxe-button-secondary min-h-0 px-6 py-3">
                {copy.layout.nav.bookSession}
              </button>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 xl:hidden">
              <div className="hidden sm:block">
                <LanguageToggle compact />
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 text-[#e8ddcc]"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </nav>

          {/* Mobile Menu */}
          {mobileOpen && (
            <div className="xl:hidden bg-[#120c09]/98 border-t border-white/10 p-4 space-y-3">
              <div className="sm:hidden">
                <LanguageToggle compact />
              </div>
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-sm uppercase tracking-[0.16em] text-[#e8ddcc]/80 hover:text-[#cba16c]"
                >
                  {item.label}
                </Link>
              ))}
              <button className="w-full luxe-button-secondary py-3">
                {copy.layout.nav.bookSession}
              </button>
            </div>
          )}
        </header>

        {/* Main Content */}
        <main>
          {children}
        </main>

        {/* Footer */}
        <footer className="luxe-section border-t border-[#b38a57]/20 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              {/* Brand */}
              <div>
                <h3 className="font-display text-xl tracking-[0.08em] uppercase mb-2 text-[#e8cfaa]">
                  {copy.layout.footer.brandTitle}
                </h3>
                <p className="text-white/60 text-sm">
                  {copy.layout.footer.brandDescription}
                </p>
              </div>

              {/* Services */}
              <div>
                <h4 className="font-semibold mb-4 text-[#e8cfaa]">{copy.layout.footer.experienceTitle}</h4>
                <ul className="space-y-2 text-sm text-white/70">
                  <li><a href="#services" className="hover:text-white transition">{copy.layout.footer.experienceLinks[0]}</a></li>
                  <li><a href="#portfolio" className="hover:text-white transition">{copy.layout.footer.experienceLinks[1]}</a></li>
                  <li><a href="#process" className="hover:text-white transition">{copy.layout.footer.experienceLinks[2]}</a></li>
                  <li><a href="#testimonials" className="hover:text-white transition">{copy.layout.footer.experienceLinks[3]}</a></li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-semibold mb-4 text-[#e8cfaa]">{copy.layout.footer.contactTitle}</h4>
                <ul className="space-y-2 text-sm text-white/70">
                  <li><a href="tel:+17705551234" className="hover:text-white transition">(770) 555-1234</a></li>
                  <li><a href="mailto:professional@rociophotography.com" className="hover:text-white transition">professional@rociophotography.com</a></li>
                  <li><a href="/" className="hover:text-white transition">rociophotography.com</a></li>
                </ul>
              </div>

              {/* Social */}
              <div>
                <h4 className="font-semibold mb-4 text-[#e8cfaa]">{copy.layout.footer.valuesTitle}</h4>
                <ul className="space-y-2 text-sm text-white/70">
                  <li>{copy.layout.footer.values[0]}</li>
                  <li>{copy.layout.footer.values[1]}</li>
                  <li>{copy.layout.footer.values[2]}</li>
                </ul>
              </div>
            </div>

            <div className="border-t border-[#b38a57]/15 pt-8 text-center text-sm text-white/55">
              <p>{copy.layout.footer.rights}</p>
            </div>
          </div>
        </footer>

        {/* Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1a1a1a',
              color: '#f8f6f3',
            },
          }}
        />
    </>
  )
}
