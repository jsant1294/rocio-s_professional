'use client'

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react'
import { Locale, siteCopy } from '@/app/i18n/translations'

interface LocaleContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en')

  useEffect(() => {
    const savedLocale = window.localStorage.getItem('rocio-locale') as Locale | null
    if (savedLocale === 'en' || savedLocale === 'es') {
      setLocale(savedLocale)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    window.localStorage.setItem('rocio-locale', locale)
  }, [locale])

  const value = useMemo(() => ({ locale, setLocale }), [locale])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)

  if (!context) {
    throw new Error('useLocale must be used within LocaleProvider')
  }

  return context
}

export function useSiteCopy() {
  const { locale } = useLocale()
  return siteCopy[locale]
}
