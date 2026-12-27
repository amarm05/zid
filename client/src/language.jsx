import { createContext, useContext, useState } from 'react'

const text = {
  en: {
    spots: 'Map',
    gallery: 'Gallery',
    viewLocation: 'View location',
    showMore: 'Show more',
    tagline: 'The street art community of Bosnia and Herzegovina.',
    explore: 'Explore the map',
    spotName: 'Spot name',
    addSpot: 'Add spot',
    noPhoto: 'No photo yet',
    addError: 'Could not add the spot',
    walls: 'Walls',
    events: 'Events',
    soon: 'Coming soon',
    login: 'Log in',
    register: 'Register',
    latest: 'Latest artworks',
    addTitle: 'Add a spot',
    addHint: 'Click the map to choose a location',
    chosen: 'Location chosen',
    spotImage: 'Spot image',
    chooseFile: 'Choose file',
    noFile: 'No file selected',
    rulesTitle: 'Rules of ZID',
    noEvents: 'No upcoming events',
    eventName: 'Event name',
    city: 'City',
    addEvent: 'Add event',
    offerWall: 'Offer a wall',
    wallName: 'Wall name or address',
    contact: 'How to contact you',
    contactWarning: 'Everyone can see this. Only offer a wall you are allowed to offer.',
    loginToOffer: 'Log in to offer a wall',
    remove: 'Remove',
    rules: [
        'Paint only where you have permission.',
        'Never paint over monuments, memorials, religious buildings or homes without consent.',
        'Respect other artists. Don’t cover their work without agreement.',
        'No hate, insults or threats on the wall.',
        'Take your cans and rubbish with you.',
    ],
    username: 'Username',
    password: 'Password (at least 6 characters)',
    logout: 'Log out',
    errorTaken: 'That username is taken',
    errorWrong: 'Wrong username or password',
    errorInvalid: 'Something went wrong. Check what you typed.',
    loginToAdd: 'Log in to add a spot',
    tagTitle: 'Spray your tag',
    clear: 'Clear',
    saveTag: 'Save tag',
  },
  bs: {
    spots: 'Mapa',
    gallery: 'Galerija',
    viewLocation: 'Prikaži lokaciju',
    showMore: 'Više',
    tagline: 'Zajednica street artist-a Bosne i Hercegovine.',
    explore: 'Istraži mapu',
    spotName: 'Naziv lokacije',
    addSpot: 'Dodaj lokaciju',
    noPhoto: 'Još nema fotografije',
    addError: 'Lokaciju nije moguće dodati',
    walls: 'Zidovi',
    events: 'Događaji',
    soon: 'Uskoro',
    login: 'Prijava',
    register: 'Registracija',
    latest: 'Najnoviji radovi',
    addTitle: 'Dodaj lokaciju',
    addHint: 'Klikni na mapu da odabereš mjesto',
    chosen: 'Mjesto je odabrano',
    spotImage: 'Slika lokacije',
    chooseFile: 'Odaberi datoteku',
    noFile: 'Nije odabrana datoteka',
    rulesTitle: 'Pravila ZID-a',
    noEvents: 'Nema nadolazećih događaja',
    eventName: 'Naziv događaja',
    city: 'Grad',
    addEvent: 'Dodaj događaj',
    offerWall: 'Ponudi zid',
    wallName: 'Naziv ili adresa zida',
    contact: 'Kako te kontaktirati',
    contactWarning: 'Ovo svi mogu vidjeti. Ponudi samo zid koji smiješ ponuditi.',
    loginToOffer: 'Prijavi se da ponudiš zid',
    remove: 'Ukloni',
    rules: [
        'Crtaj samo tamo gdje imaš dozvolu.',
        'Nikad ne crtaj po spomenicima, spomen-obilježjima, vjerskim objektima ili kućama bez pristanka.',
        'Poštuj druge umjetnike. Ne prekrivaj njihove radove bez dogovora.',
        'Bez mržnje, uvreda i prijetnji na zidu.',
        'Ponesi svoje sprejeve i smeće sa sobom.',
    ],
    username: 'Korisničko ime',
    password: 'Lozinka (najmanje 6 znakova)',
    logout: 'Odjava',
    errorTaken: 'To korisničko ime je zauzeto',
    errorWrong: 'Pogrešno korisničko ime ili lozinka',
    errorInvalid: 'Nešto nije u redu. Provjeri šta si upisao.',
    loginToAdd: 'Prijavi se da dodaš lokaciju',
    tagTitle: 'Nacrtaj svoj tag',
    clear: 'Obriši',
    saveTag: 'Sačuvaj tag',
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