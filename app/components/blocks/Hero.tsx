'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSiteCopy } from '../i18n/LocaleProvider'

const heroImages = {
  desktop: '/images/hero-portrait.jpg',
  tablet: '/images/hero-portrait-tablet.jpg',
  tabletPortrait: '/images/hero-portrait-tablet-portrait.jpg',
  tabletLandscape: '/images/hero-portrait-tablet-landscape.jpg',
  mobile: '/images/hero-portrait-mobile.jpg',
}

const heroFallbackImage = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1400&q=80'

function preloadImage(src: string) {
  return new Promise<boolean>((resolve) => {
    const image = new Image()
    image.onload = () => resolve(true)
    image.onerror = () => resolve(false)
    image.src = src
  })
}

export function Hero() {
  const [desktopImageSrc, setDesktopImageSrc] = useState(heroImages.desktop)
  const [tabletPortraitImageSrc, setTabletPortraitImageSrc] = useState(heroImages.tablet)
  const [tabletLandscapeImageSrc, setTabletLandscapeImageSrc] = useState(heroImages.tablet)
  const [mobileImageSrc, setMobileImageSrc] = useState(heroImages.mobile)
  const [compactViewport, setCompactViewport] = useState<'mobile' | 'tablet-portrait' | 'tablet-landscape'>('mobile')
  const copy = useSiteCopy().hero

  useEffect(() => {
    let isCancelled = false

    async function loadTabletVariants() {
      const [hasTabletPortrait, hasTabletLandscape] = await Promise.all([
        preloadImage(heroImages.tabletPortrait),
        preloadImage(heroImages.tabletLandscape),
      ])

      if (isCancelled) {
        return
      }

      setTabletPortraitImageSrc(hasTabletPortrait ? heroImages.tabletPortrait : heroImages.tablet)
      setTabletLandscapeImageSrc(hasTabletLandscape ? heroImages.tabletLandscape : heroImages.tablet)
    }

    loadTabletVariants()

    return () => {
      isCancelled = true
    }
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    const updateCompactViewport = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      const isLandscape = width > height

      if (width < 640 || (isLandscape && height <= 540)) {
        setCompactViewport('mobile')
        return
      }

      if (width < 1280 && isLandscape) {
        setCompactViewport('tablet-landscape')
        return
      }

      if (width < 1280) {
        setCompactViewport('tablet-portrait')
        return
      }

      setCompactViewport('tablet-landscape')
    }

    updateCompactViewport()
    window.addEventListener('resize', updateCompactViewport)
    window.addEventListener('orientationchange', updateCompactViewport)

    return () => {
      window.removeEventListener('resize', updateCompactViewport)
      window.removeEventListener('orientationchange', updateCompactViewport)
    }
  }, [])

  const compactImageSrc =
    compactViewport === 'mobile'
      ? mobileImageSrc
      : compactViewport === 'tablet-portrait'
        ? tabletPortraitImageSrc
        : tabletLandscapeImageSrc

  const compactImageKey = `${compactViewport}-${compactImageSrc}`

  function handleCompactImageError() {
    if (compactViewport === 'mobile') {
      if (mobileImageSrc !== heroFallbackImage) {
        setMobileImageSrc(heroFallbackImage)
      }
      return
    }

    if (compactViewport === 'tablet-portrait') {
      if (tabletPortraitImageSrc !== heroImages.tablet) {
        setTabletPortraitImageSrc(heroImages.tablet)
        return
      }

      if (tabletPortraitImageSrc !== heroFallbackImage) {
        setTabletPortraitImageSrc(heroFallbackImage)
      }
      return
    }

    if (tabletLandscapeImageSrc !== heroImages.tablet) {
      setTabletLandscapeImageSrc(heroImages.tablet)
      return
    }

    if (tabletLandscapeImageSrc !== heroFallbackImage) {
      setTabletLandscapeImageSrc(heroFallbackImage)
    }
  }

  return (
    <section className="relative min-h-screen overflow-hidden border-b border-[#b38a57]/20 bg-[#070504] pt-24 sm:pt-28 xl:pt-32">
      <div className="absolute inset-0 hidden xl:block bg-[radial-gradient(circle_at_62%_30%,rgba(145,109,66,0.26),transparent_28%),radial-gradient(circle_at_78%_28%,rgba(255,240,214,0.08),transparent_20%),linear-gradient(90deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.28)_38%,rgba(0,0,0,0.12)_100%)]" />
      <div className="absolute inset-y-0 left-0 hidden w-[42%] bg-black/58 xl:block" />
      <div className="absolute inset-0 xl:hidden overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(176,132,80,0.24),transparent_26%),linear-gradient(180deg,rgba(5,3,3,0.88)_0%,rgba(5,3,3,0.7)_28%,rgba(5,3,3,0.78)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black via-black/50 to-transparent" />
      </div>
      <motion.div
        className="luxe-ambient-orb h-36 w-36 bg-[rgba(201,152,90,0.26)] left-[6%] top-[14%] sm:h-40 sm:w-40 sm:left-[10%] sm:top-[18%]"
        animate={{ opacity: [0.28, 0.68, 0.28] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="luxe-ambient-orb orb-delay orb-slow h-44 w-44 bg-[rgba(255,223,180,0.14)] right-[5%] top-[12%] sm:h-52 sm:w-52 sm:right-[14%] sm:top-[14%]"
        animate={{ opacity: [0.18, 0.48, 0.18] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="relative min-h-[calc(100vh-6rem)] pb-10 md:min-h-[calc(100vh-7rem)] md:pb-14">
        <div className="grid items-start gap-10 xl:grid-cols-[minmax(25rem,33rem)_1fr] min-h-[calc(100vh-6rem)] xl:items-center">
        <motion.div
          className="relative z-10 px-4 pt-4 pb-8 sm:px-6 sm:pt-8 sm:pb-10 md:px-8 md:pt-10 md:pb-12 xl:py-8 xl:px-0 xl:pl-10 2xl:pl-14"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            className="section-label mb-5 sm:mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            {copy.eyebrow}
          </motion.p>

          <motion.div
            className="luxe-divider max-w-[12rem] mb-5 sm:max-w-[18rem] sm:mb-7"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.18, duration: 0.8 }}
            style={{ transformOrigin: 'left' }}
          />

          <motion.h1
            className="mb-5 max-w-[7ch] text-[clamp(2.85rem,16vw,4.85rem)] tracking-[-0.04em] sm:max-w-[8ch] sm:text-[clamp(3.4rem,11vw,5.2rem)] md:max-w-[8ch] md:text-[clamp(3.8rem,8vw,5.3rem)] xl:mb-6 xl:max-w-[12ch] xl:text-[clamp(3.4rem,9vw,6rem)]"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.9 }}
          >
            {copy.titleTop}
            <br />
            {copy.titleMiddle}
            <br />
            <span className="hero-script text-gradient text-[0.82em] tracking-normal">
              {copy.titleAccent}
            </span>
          </motion.h1>

          <motion.div
            className="relative mb-6 xl:hidden"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.8 }}
          >
            <div className="absolute inset-0 rounded-[1.75rem] bg-[radial-gradient(circle_at_50%_18%,rgba(184,140,84,0.24),transparent_34%)] blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-[#b38a57]/18 bg-[linear-gradient(180deg,rgba(31,20,16,0.94),rgba(16,10,8,0.98))] shadow-[0_26px_60px_rgba(0,0,0,0.36)] aspect-[5/6] sm:aspect-[11/10] md:aspect-[5/4] md:mx-auto md:max-w-[920px]">
              <img
                key={compactImageKey}
                src={compactImageSrc}
                alt="Signature portrait hero"
                className="h-full w-full object-contain object-center bg-[#120c09] p-2 sm:p-3 md:p-1 lg:p-0"
                onError={handleCompactImageError}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,5,4,0.05)_0%,rgba(8,5,4,0)_36%,rgba(8,5,4,0.38)_100%)]" />
              <div className="absolute left-3 right-3 top-3 flex justify-end sm:left-4 sm:right-4 sm:top-4">
                <div className="luxe-badge flex flex-col items-center rounded-full px-4 py-2 text-center sm:block sm:text-left">
                  <div className="luxe-badge-value text-[1rem] sm:text-[1.1rem]">{copy.privateBadgeValue}</div>
                  <div className="luxe-badge-label mt-0.5 text-[0.5rem] leading-[1.1] tracking-[0.24em] text-[#d6b382]/72 sm:mt-0 sm:text-inherit sm:leading-inherit sm:tracking-inherit sm:text-inherit">
                    {copy.privateBadgeLabel.split('\n')[1]}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.p
            className="luxe-copy text-[1rem] mb-7 max-w-[34rem] leading-relaxed sm:text-[1.08rem] md:text-[1.05rem] xl:mb-10 xl:max-w-md xl:text-[1.15rem]"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34, duration: 0.75 }}
          >
            {copy.description}
          </motion.p>

          <motion.div
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 mb-8 xl:mb-10"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
          >
            <Link href="#services" className="sm:flex-1 xl:flex-none">
              <button className="luxe-button w-full sm:w-auto">
                {copy.primaryCta}
                <ArrowRight size={18} />
              </button>
            </Link>
            <Link href="#portfolio" className="sm:flex-1 xl:flex-none">
              <button className="luxe-button-secondary w-full sm:w-auto">
                {copy.secondaryCta}
              </button>
            </Link>
          </motion.div>

          <motion.div
            className="hidden items-center gap-3 text-[0.74rem] uppercase tracking-[0.18em] text-[#d6b382]/78 sm:flex sm:flex-wrap sm:text-[0.82rem] xl:gap-4 xl:text-[0.88rem]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58, duration: 0.7 }}
          >
            <span>{copy.values[0]}</span>
            <span className="text-[#8d6b45]">•</span>
            <span>{copy.values[1]}</span>
            <span className="text-[#8d6b45]">•</span>
            <span>{copy.values[2]}</span>
          </motion.div>

          <motion.div
            className="hidden 2xl:flex items-center gap-4 mt-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72, duration: 0.8 }}
          >
            <div className="luxe-badge rounded-2xl">
              <div className="luxe-badge-value">{copy.badgeOneValue}</div>
              <div className="luxe-badge-label">{copy.badgeOneLabel.split('\n')[0]}<br />{copy.badgeOneLabel.split('\n')[1]}</div>
            </div>
            <div className="luxe-badge rounded-2xl">
              <div className="luxe-badge-value">{copy.badgeTwoValue}</div>
              <div className="luxe-badge-label">{copy.badgeTwoLabel.split('\n')[0]}<br />{copy.badgeTwoLabel.split('\n')[1]}</div>
            </div>
          </motion.div>

          <motion.div
            className="hidden xl:block luxe-scroll-cue mt-10 text-[0.68rem] uppercase tracking-[0.34em] text-[#d6b382]/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.95, duration: 0.7 }}
          >
            <span>{copy.scrollCue}</span>
          </motion.div>

          <motion.div
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.68rem] uppercase tracking-[0.18em] text-[#d6b382]/72 sm:hidden"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72, duration: 0.75 }}
          >
            <span>{copy.values[0]}</span>
            <span className="text-[#8d6b45]">•</span>
            <span>{copy.values[1]}</span>
            <span className="text-[#8d6b45]">•</span>
            <span>{copy.values[2]}</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative hidden xl:block min-h-[700px] self-stretch"
          initial={{ opacity: 0, x: 28, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.05, ease: 'easeOut' }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(177,129,75,0.24),transparent_45%),linear-gradient(180deg,rgba(37,24,20,0.42),rgba(10,6,5,0))]" />
          <div className="absolute left-0 right-0 top-[2%] bottom-[6%] overflow-hidden border-y border-white/10">
            <motion.img
              src={desktopImageSrc}
              alt="Signature portrait hero"
              className="h-full w-full object-cover object-[58%_center]"
              initial={{ scale: 1.08 }}
              animate={{ scale: [1.08, 1.03, 1.08] }}
              transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
              onError={() => {
                if (desktopImageSrc !== heroFallbackImage) {
                  setDesktopImageSrc(heroFallbackImage)
                }
              }}
            />
            <motion.div
              className="absolute inset-y-0 -left-[18%] w-[24%] bg-[linear-gradient(90deg,transparent,rgba(255,230,191,0.18),transparent)] blur-xl"
              animate={{ x: ['0%', '420%'] }}
              transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.2 }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.18),rgba(0,0,0,0.02)_38%,rgba(0,0,0,0.12))]" />
            <motion.div
              className="absolute right-[6%] top-[10%] luxe-badge rounded-2xl hidden xl:flex"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: [0, -6, 0] }}
              transition={{ opacity: { delay: 0.85, duration: 0.8 }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}
            >
              <div className="luxe-badge-value">{copy.privateBadgeValue}</div>
              <div className="luxe-badge-label">{copy.privateBadgeLabel.split('\n')[0]}<br />{copy.privateBadgeLabel.split('\n')[1]}</div>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 luxe-grid-line pt-7 px-8 xl:px-12">
            <div className="flex items-center justify-between text-[0.95rem] uppercase tracking-[0.26em] text-[#d6b382]/72">
              <span>{copy.values[0]}</span>
              <span>{copy.values[1]}</span>
              <span>{copy.values[2]}</span>
            </div>
          </div>
        </motion.div>
      </div>
      </div>
    </section>
  )
}
