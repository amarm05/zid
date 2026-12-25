import { createContext, useContext, useState } from 'react'

const text = {
  en: {
    spots: 'Spots',
    tagline: 'The street art community of Bosnia and Herzegovina.',
    explore: 'Explore the map',
    spotName: 'Spot name',
    addSpot: 'Add spot',
    noPhoto: 'No photo yet',
    addError: 'Could not add the spot',
  },
  bs: {
    spots: 'Lokacije',
    tagline: 'Zajednica ulične umjetnosti Bosne i Hercegovine.',
    explore: 'Istraži mapu',
    spotName: 'Naziv lokacije',
    addSpot: 'Dodaj lokaciju',
    noPhoto: 'Još nema fotografije',
    addError: 'Lokaciju nije moguće dodati',
  },
}

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'bs')

  function toggle() {
    const next = lang === 'bs' ? 'en' : 'bs'
    localStorage.setItem('lang', next)
    setLang(next)
  }

  return (
    <LanguageContext.Provider value={{ t: text[lang], lang, toggle }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)