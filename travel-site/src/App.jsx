import { useState } from 'react'

import { Icon } from '@iconify/react'

const packages = [
  {
    title: 'Everest Base Camp Trek: See the Majestic Mt. Everest',
    location: 'Annapurna, France',
    country: 'India',
    duration: '4 Days - 2 Nights',
    discount: '83% off',
    price: 'INR 250',
    oldPrice: 'INR 1500',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Maldives: The Travel and Experience of the Lifetime',
    location: 'Annapurna, France',
    country: 'India',
    duration: '4 Days - 2 Nights',
    discount: '83% off',
    price: 'INR 250',
    oldPrice: 'INR 1500',
    image:
      'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Experience the Incredible India With travelo',
    location: 'Annapurna, France',
    country: 'India',
    duration: '4 Days - 2 Nights',
    discount: '83% off',
    price: 'INR 250',
    oldPrice: 'INR 1500',
    image:
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Bali Island Escape With Beachfront Resorts',
    location: 'Ubud, Indonesia',
    country: 'Indonesia',
    duration: '5 Days - 4 Nights',
    discount: '75% off',
    price: 'INR 320',
    oldPrice: 'INR 1280',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Swiss Alps Adventure For Scenic Mountain Lovers',
    location: 'Zermatt, Switzerland',
    country: 'Switzerland',
    duration: '6 Days - 5 Nights',
    discount: '68% off',
    price: 'INR 410',
    oldPrice: 'INR 1320',
    image:
      'https://images.unsplash.com/photo-1516569425522-4b3f8c5cf1f3?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Dubai Luxury Tour With Desert Safari',
    location: 'Dubai, UAE',
    country: 'United Arab Emirates',
    duration: '4 Days - 3 Nights',
    discount: '62% off',
    price: 'INR 280',
    oldPrice: 'INR 740',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Thailand Coastal Getaway With Island Views',
    location: 'Phuket, Thailand',
    country: 'Thailand',
    duration: '5 Days - 4 Nights',
    discount: '71% off',
    price: 'INR 265',
    oldPrice: 'INR 910',
    image:
      'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Paris City Break For Food And Fashion',
    location: 'Paris, France',
    country: 'France',
    duration: '3 Days - 2 Nights',
    discount: '54% off',
    price: 'INR 190',
    oldPrice: 'INR 410',
    image:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Tokyo City Explorer With Modern Tech',
    location: 'Tokyo, Japan',
    country: 'Japan',
    duration: '5 Days - 4 Nights',
    discount: '65% off',
    price: 'INR 340',
    oldPrice: 'INR 970',
    image:
      'https://images.unsplash.com/photo-1540959375944-7049f642e9da?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Rome Historical Tour With Ancient Ruins',
    location: 'Rome, Italy',
    country: 'Italy',
    duration: '4 Days - 3 Nights',
    discount: '58% off',
    price: 'INR 275',
    oldPrice: 'INR 655',
    image:
      'https://images.unsplash.com/photo-1552832860-cfb67165eaf0?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Barcelona Beach Escape With Gaudí',
    location: 'Barcelona, Spain',
    country: 'Spain',
    duration: '4 Days - 3 Nights',
    discount: '61% off',
    price: 'INR 245',
    oldPrice: 'INR 630',
    image:
      'https://images.unsplash.com/photo-1583509132746-187c5fad4ffd?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'New Zealand Adventure With Nature',
    location: 'Auckland, New Zealand',
    country: 'New Zealand',
    duration: '7 Days - 6 Nights',
    discount: '72% off',
    price: 'INR 580',
    oldPrice: 'INR 2070',
    image:
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80',
  },
]

const destinationTiles = [
  {
    name: 'Mount Kawah Ijen',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Mount Bromo',
    image:
      'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Labuan Bajo',
    image:
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Mount Ritnanji',
    image:
      'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=80',
  },
]

const travelModes = [
  { icon: 'mdi:airplane', label: 'Flight', active: true },
  { icon: 'mdi:office-building', label: 'Hotel' },
  { icon: 'mdi:bus', label: 'Bus' },
  { icon: 'mdi:car', label: 'Car' },
  { icon: 'mdi:beach', label: 'Holiday' },
]

const places = [
  { city: 'New York', detail: 'John F. Kennedy International Airport' },
  { city: 'London', detail: 'LCY, London City Airport' },
  { city: 'Paris', detail: 'CDG, Charles de Gaulle Airport' },
  { city: 'Tokyo', detail: 'HND, Haneda Airport' },
]

const dateOptions = [
  { day: '15', month: 'December', detail: 'Sunday 2025' },
  { day: '21', month: 'January', detail: 'Wednesday 2026' },
  { day: '08', month: 'March', detail: 'Monday 2026' },
  { day: '19', month: 'April', detail: 'Saturday 2026' },
]

function App() {
  const [selectedMode, setSelectedMode] = useState('Flight')
  const [selectedTripType, setSelectedTripType] = useState('Round Trip')
  const [selectedCabin, setSelectedCabin] = useState('Premium Economy')
  const [fromPlaceIndex, setFromPlaceIndex] = useState(0)
  const [toPlaceIndex, setToPlaceIndex] = useState(1)
  const [departureDateIndex, setDepartureDateIndex] = useState(0)
  const [returnDateIndex, setReturnDateIndex] = useState(1)
  const [packagePage, setPackagePage] = useState(0)

  const cardsPerScreen = 3
  const totalScreens = Math.ceil(packages.length / cardsPerScreen)

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const cyclePlace = (setter) => {
    setter((currentIndex) => (currentIndex + 1) % places.length)
  }

  return (
    <div className="travel-shell font-body text-slate-700">
      <nav className="border-b border-blue-50 px-3 py-3 md:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Icon icon="solar:map-point-wave-bold" className="text-2xl text-brand-500" />
            <h1 className="font-heading text-xl font-bold text-brand-900">Travelo</h1>
          </div>
          <div className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
            <button type="button" onClick={() => scrollToSection('hero')}>
              Home
            </button>
            <button type="button" onClick={() => scrollToSection('destinations')}>
              Destination
            </button>
            <button type="button" onClick={() => scrollToSection('packages')}>
              Package
            </button>
            <button type="button" onClick={() => scrollToSection('why-choose')}>
              Contact
            </button>
          </div>
          <button type="button" onClick={() => scrollToSection('hero')} className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white shadow-soft">
            Login
          </button>
        </div>
      </nav>

      <section id="hero" className="animate-floatUp px-3 pb-8 md:px-6 md:pb-56 lg:px-8">
        <div className="mx-auto max-w-6xl overflow-visible rounded-2xl border border-blue-100">
          <div
            className="hero-overlay relative min-h-[290px] rounded-2xl bg-cover bg-center p-6 md:min-h-[340px] md:p-10"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1800&q=80')",
            }}
          >
            <h2 className="text-center font-heading text-3xl font-extrabold text-white md:text-6xl">
              Pack Your bags, Adventure Eaits!
            </h2>
            <p className="mx-auto mt-2 max-w-3xl text-center text-sm text-blue-50 md:text-xl">
              Discover handpicked destinations and unforgettable experiences built for your next getaway.
            </p>

            <div className="mx-auto mt-6 flex w-full max-w-3xl flex-wrap justify-center gap-2 rounded-xl bg-white/95 p-2 backdrop-blur md:mt-8">
              {travelModes.map((mode) => (
                <button
                  type="button"
                  key={mode.label}
                  onClick={() => setSelectedMode(mode.label)}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors INR {
                    selectedMode === mode.label ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Icon icon={mode.icon} className="text-base" />
                  {mode.label}
                </button>
              ))}
            </div>

            <div className="mt-4 w-full rounded-2xl border border-white/30 bg-white/15 p-4 shadow-2xl backdrop-blur-md md:absolute md:left-1/2 md:top-[76%] md:z-20 md:w-[92%] md:max-w-5xl md:-translate-x-1/2 md:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
                {['One Way', 'Round Trip', 'Multi City'].map((tripType) => (
                  <button
                    key={tripType}
                    type="button"
                    onClick={() => setSelectedTripType(tripType)}
                    className={`rounded-md px-4 py-1 text-sm font-semibold transition-colors INR {
                      selectedTripType === tripType ? 'bg-brand-500 text-white' : 'bg-white text-slate-700'
                    }`}
                  >
                    {tripType}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSelectedCabin('Premium Economy')}
                  className={`ml-0 rounded-md px-4 py-1 text-sm font-semibold transition-colors md:ml-auto INR {
                    selectedCabin === 'Premium Economy' ? 'bg-orange-500 text-white' : 'bg-white text-slate-700'
                  }`}
                >
                  Premium Economy
                </button>
              </div>

              <div className="grid gap-3 md:grid-cols-[1.1fr_36px_1.1fr_1fr_1fr]">
                <div className="rounded-lg bg-white/95 p-3 shadow">
                  <p className="text-xs font-semibold uppercase text-slate-500">From</p>
                  <div className="mt-1 flex items-start justify-between gap-3">
                    <div>
                      <p className="font-heading text-2xl font-extrabold text-slate-800">{places[fromPlaceIndex].city}</p>
                      <p className="text-xs text-slate-500">{places[fromPlaceIndex].detail}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => cyclePlace(setFromPlaceIndex)}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-200"
                    >
                      Change
                    </button>
                  </div>
                </div>
                <div className="flex h-full items-center justify-center rounded-lg bg-white/95 text-2xl text-slate-500 shadow">
                  <Icon icon="mdi:swap-horizontal" />
                </div>
                <div className="rounded-lg bg-white/95 p-3 shadow">
                  <p className="text-xs font-semibold uppercase text-slate-500">To</p>
                  <div className="mt-1 flex items-start justify-between gap-3">
                    <div>
                      <p className="font-heading text-2xl font-extrabold text-slate-800">{places[toPlaceIndex].city}</p>
                      <p className="text-xs text-slate-500">{places[toPlaceIndex].detail}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => cyclePlace(setToPlaceIndex)}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-200"
                    >
                      Change
                    </button>
                  </div>
                </div>
                <div className="rounded-lg bg-white/95 p-3 shadow">
                  <p className="text-xs font-semibold uppercase text-slate-500">Departure</p>
                  <div className="mt-1 flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-end gap-2">
                        <p className="font-heading text-4xl font-black text-brand-500">
                          {dateOptions[departureDateIndex].day}
                        </p>
                        <p className="pb-1 font-heading text-2xl font-bold text-slate-800">
                          {dateOptions[departureDateIndex].month}
                        </p>
                      </div>
                      <p className="text-xs text-slate-500">{dateOptions[departureDateIndex].detail}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDepartureDateIndex((currentIndex) => (currentIndex + 1) % dateOptions.length)}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-200"
                    >
                      Change
                    </button>
                  </div>
                </div>
                <div className="rounded-lg bg-white/95 p-3 shadow">
                  <p className="text-xs font-semibold uppercase text-slate-500">Return</p>
                  <div className="mt-1 flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-end gap-2">
                        <p className="font-heading text-4xl font-black text-brand-500">
                          {dateOptions[returnDateIndex].day}
                        </p>
                        <p className="pb-1 font-heading text-2xl font-bold text-slate-800">
                          {dateOptions[returnDateIndex].month}
                        </p>
                      </div>
                      <p className="text-xs text-slate-500">{dateOptions[returnDateIndex].detail}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReturnDateIndex((currentIndex) => (currentIndex + 1) % dateOptions.length)}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-200"
                    >
                      Change
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => scrollToSection('packages')}
                  className="flex items-center gap-2 rounded-lg bg-brand-500 px-8 py-2 text-lg font-semibold text-white"
                >
                  <Icon icon="mdi:magnify" className="text-xl" />
                  Search {selectedMode}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="journey" className="mx-auto grid max-w-6xl items-center gap-8 px-3 py-12 md:grid-cols-2 md:px-6 md:py-16 lg:px-8">
        <div className="relative">
          <div className="absolute -left-8 top-0 h-32 w-32 rounded-3xl bg-orange-500 md:-left-12 md:h-48 md:w-48"></div>
          <img
            src="https://plus.unsplash.com/premium_photo-1663088923485-58685ba14d5f?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Travel Around The World"
            className="relative z-10 rounded-2xl object-cover shadow-lg h-80 w-full md:h-96"
          />
        </div>
        <div className="text-center md:text-left">
          <h2 className="font-heading text-3xl font-extrabold text-brand-900 md:text-5xl">Travel Around The World With Us</h2>
          <p className="mt-4 text-sm text-slate-600 md:text-base">
            Embark on a global adventure as we invite you to traverse the wonders of diverse cultures and breathtaking landscapes. Let us be your compass to an unforgettable journey.
          </p>
          <button type="button" onClick={() => scrollToSection('destinations')} className="mt-6 rounded-lg bg-brand-500 px-8 py-3 font-semibold text-white hover:shadow-soft">
            Explore Now →
          </button>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-3 pt-8 md:grid-cols-2 md:px-6 md:pt-12 lg:px-8">
        <div>
          <p className="font-heading text-xs font-bold uppercase tracking-[0.3em] text-orange-500">Our Experience</p>
          <h3 className="font-heading mt-3 text-4xl font-extrabold text-brand-900">Our Stories Have <span className="text-orange-500">Adventures</span></h3>
          <p className="mt-4 text-sm text-slate-600">
            We are experienced in bringing adventures to stay their journey, with all outdoor destinations in the world as our specialties. Start your adventure now! Nature has already called you!
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="font-heading text-3xl font-extrabold text-orange-500">12K+</p>
              <p className="mt-1 text-xs font-semibold text-slate-600">Success Journey</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-3xl font-extrabold text-orange-500">16K+</p>
              <p className="mt-1 text-xs font-semibold text-slate-600">Awards Winning</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-3xl font-extrabold text-orange-500">20K+</p>
              <p className="mt-1 text-xs font-semibold text-slate-600">Years Of Experience</p>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute h-80 w-80 rounded-full bg-amber-200"></div>
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80"
            alt="Travel Expert"
            className="relative z-10 h-72 w-72 rounded-full object-cover shadow-lg"
          />
          <div className="absolute right-0 top-16 z-20 rounded-2xl bg-white p-3 shadow-lg">
            <div className="flex items-center gap-2">
              <Icon icon="mdi:account-check" className="text-orange-500 text-2xl" />
              <div>
                <p className="font-heading text-sm font-bold text-orange-500">5000+</p>
                <p className="text-xs text-slate-600">Customer</p>
              </div>
            </div>
          </div>
          <div className="absolute bottom-16 right-0 z-20 rounded-2xl bg-white p-3 shadow-lg">
            <div className="text-center">
              <p className="font-heading text-2xl font-bold text-orange-500">600%</p>
              <p className="text-xs text-slate-600">Destination</p>
            </div>
          </div>
        </div>
      </section>

      <section id="destinations" className="mx-auto max-w-6xl px-3 pt-8 md:px-6 md:pt-10 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 md:items-end">
          <h3 className="font-heading text-4xl font-extrabold text-brand-900 md:text-6xl">
            Popular <span className="text-orange-500">Destinations</span>
          </h3>
          <div className="md:justify-self-end">
            <p className="max-w-md text-sm text-slate-600 md:text-base">
              Explore some of the world's most sought-after travel spots, carefully curated for every kind of traveler.
            </p>
            <button type="button" onClick={() => scrollToSection('packages')} className="mt-4 rounded-lg bg-brand-500 px-8 py-3 font-semibold text-white hover:shadow-soft">
              View All Destinations
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <article className="group relative overflow-hidden rounded-xl md:row-span-2">
            <img
              src={destinationTiles[0].image}
              alt={destinationTiles[0].name}
              className="h-[18rem] w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-full"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
              <div className="flex items-center gap-2 text-lg font-semibold">
                <Icon icon="mdi:map-marker-outline" className="text-xl" />
                <span>{destinationTiles[0].name}</span>
              </div>
            </div>
          </article>

          <article className="group relative overflow-hidden rounded-xl">
            <img
              src={destinationTiles[1].image}
              alt={destinationTiles[1].name}
              className="h-[11rem] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
              <div className="flex items-center gap-2 text-lg font-semibold">
                <Icon icon="mdi:map-marker-outline" className="text-xl" />
                <span>{destinationTiles[1].name}</span>
              </div>
            </div>
          </article>

          <article className="group relative overflow-hidden rounded-xl">
            <img
              src={destinationTiles[2].image}
              alt={destinationTiles[2].name}
              className="h-[11rem] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
              <div className="flex items-center gap-2 text-lg font-semibold">
                <Icon icon="mdi:map-marker-outline" className="text-xl" />
                <span>{destinationTiles[2].name}</span>
              </div>
            </div>
          </article>

          <article className="group relative overflow-hidden rounded-xl md:col-span-2">
            <img
              src={destinationTiles[3].image}
              alt={destinationTiles[3].name}
              className="h-[14rem] w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-[16rem]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
              <div className="flex items-center gap-2 text-lg font-semibold">
                <Icon icon="mdi:map-marker-outline" className="text-xl" />
                <span>{destinationTiles[3].name}</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="packages" className="mx-auto max-w-6xl px-3 pt-12 md:px-6 lg:px-8">
        <div>
          <p className="text-center font-heading text-2xl font-semibold text-orange-400">Awesome Tour</p>
          <h3 className="mt-1 text-center font-heading text-5xl font-extrabold text-brand-900">
            Best <span className="text-orange-500">Holiday</span> Package
          </h3>
          <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-slate-500">
            Curabitur aliquet quam id dui posuere blandit. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Vestibulum ac diam sit.
          </p>

          <div className="mt-8 pb-6">
            <div className="mx-auto flex max-w-6xl justify-center gap-6 px-3 md:px-6">
              {packages
                .slice(packagePage * cardsPerScreen, (packagePage + 1) * cardsPerScreen)
                .map((trip) => (
                <article
                  key={trip.title}
                  className="flex w-full flex-col overflow-hidden rounded-xl bg-white shadow-lg transition-shadow hover:shadow-xl"
              >
                <img src={trip.image} alt={trip.title} className="h-52 w-full object-cover" />
                <div className="flex flex-1 flex-col p-6">
                  <h4 className="font-heading text-xl font-bold leading-snug text-slate-900">{trip.title}</h4>

                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                    <Icon icon="mdi:map-marker-outline" className="text-lg" />
                    <span>{trip.location}</span>
                  </div>

                  <div className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                    <Icon icon="mdi:clock-outline" className="text-lg" />
                    <span>{trip.duration}</span>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-2">
                      <p className="font-heading text-4xl font-bold text-slate-900">{trip.price}</p>
                      <p className="text-sm text-slate-400 line-through">{trip.oldPrice}</p>
                    </div>
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-bold text-orange-500">{trip.discount}</span>
                  </div>

                  <button type="button" onClick={() => scrollToSection('about')} className="mt-auto w-full rounded-lg bg-blue-600 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-700">
                    View Details
                  </button>
                </div>
              </article>
            ))}
            </div>
          </div>

          <div className="mt-2 flex justify-center">
            <div className="flex items-center gap-3">
              {Array.from({ length: totalScreens }).map((_, index) => (
                <button
                  type="button"
                  key={index}
                  aria-label={`Go to package screen INR {index + 1}`}
                  onClick={() => setPackagePage(index)}
                  className={`h-3.5 w-3.5 rounded-full border transition-all INR {
                    index === packagePage
                      ? 'scale-110 border-orange-400 bg-orange-400'
                      : 'border-slate-300 bg-slate-200 hover:bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <button type="button" onClick={() => scrollToSection('why-choose')} className="rounded-lg bg-blue-600 px-12 py-3 text-lg font-semibold text-white transition-colors hover:bg-blue-700">
              View More
            </button>
          </div>

          <section id="about" className="mt-8 bg-white px-2 py-6 sm:px-4 lg:px-0 lg:py-10">
            <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
              <div className="relative mx-auto w-full max-w-[560px]">
                <div className="absolute -left-4 top-4 h-28 w-28 rounded-2xl bg-[#f5f7fb] shadow-[0_12px_28px_rgba(34,53,92,0.08)] sm:-left-10 sm:top-8 sm:h-36 sm:w-36"></div>
                <div className="relative ml-8 sm:ml-14">
                  <img
                    src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1200&q=80"
                    alt="Traveler overlooking mountains"
                    className="h-[330px] w-full rounded-[1.35rem] object-cover shadow-[0_18px_35px_rgba(15,23,42,0.18)] sm:h-[380px]"
                  />
                </div>

                <div className="relative -mt-16 flex w-[92%] max-w-[340px] items-end gap-4 rounded-[1.15rem] bg-white p-3 shadow-[0_18px_35px_rgba(15,23,42,0.12)] ring-1 ring-slate-100 sm:-mt-20 sm:ml-0 sm:p-4">
                  <img
                    src="https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=700&q=80"
                    alt="Happy travelers"
                    className="h-28 w-28 rounded-[1rem] object-cover shadow-md sm:h-32 sm:w-32"
                  />
                  <div className="pb-2 sm:pb-3">
                    <h4 className="max-w-[170px] font-heading text-lg font-extrabold leading-snug text-brand-900 sm:text-[1.6rem]">
                      Find Your Best Destination
                    </h4>
                    <button
                      type="button"
                      aria-label="Play destination preview"
                      onClick={() => scrollToSection('destinations')}
                      className="mt-3 inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#ff8a4c] text-[#ff8a4c] transition-transform hover:scale-105"
                    >
                      <Icon icon="mdi:play" className="ml-0.5 text-lg" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="max-w-xl">
                <p className="font-heading text-xs font-extrabold uppercase tracking-[0.25em] text-[#f18b6f]">
                  About Travio
                </p>
                <h3 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-brand-900 sm:text-5xl">
                  World Best Travel Agency Company Since 2008
                </h3>
                <p className="mt-5 max-w-lg text-sm leading-7 text-slate-500 sm:text-base">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore
                  dolore magna aliqua. Quis ipsum suspendisse ultrices gravida risus commodo viverra maecenas accumsan
                  lacus vel facilisis.
                </p>

                <ul className="mt-6 space-y-3">
                  {[
                    'Ratione voluptatem. Seque nesciunt',
                    'Ratione voluptatem',
                    'Ratione voluptatem. Sequi',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-slate-600 sm:text-base">
                      <Icon icon="mdi:check" className="mt-0.5 text-xl text-slate-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button type="button" onClick={() => scrollToSection('packages')} className="mt-7 rounded-md bg-[#2f7ef7] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(47,126,247,0.25)] transition-transform hover:-translate-y-0.5">
                  Find Tours
                </button>
              </div>
            </div>
          </section>

          <section className="mt-8 -mx-3 overflow-hidden rounded-none bg-[#f47a2b] text-white shadow-[0_18px_40px_rgba(244,122,43,0.25)] sm:-mx-4 md:-mx-6 lg:-mx-8">
            <div className="relative grid min-h-[190px] items-center gap-6 px-5 py-6 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
              <div className="relative z-10 max-w-xl">
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-orange-100/80">Go & Discover</p>
                <h3 className="mt-2 font-heading text-2xl font-semibold sm:text-3xl">Get Special Offer</h3>
                <p className="mt-2 max-w-md text-xs leading-5 text-orange-50/90 sm:text-sm">
                  Curabitur aliquet quam id dui posuere blandit. Vivamus magna justo, lacinia eget consectetur sed,
                  convallis at tellus.
                </p>
                <button type="button" onClick={() => scrollToSection('hero')} className="mt-4 rounded-md bg-[#2f7ef7] px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_18px_rgba(47,126,247,0.3)] sm:px-5 sm:text-sm">
                  Open and Account
                </button>
              </div>

              <div className="relative flex min-h-[120px] items-center justify-center lg:min-h-[160px] lg:justify-end">
                <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-[38%] -translate-y-[46%] rounded-full bg-white/10 blur-xl"></div>
                <div className="relative flex items-end gap-3 sm:gap-4">
                  <div className="text-right">
                    <div className="flex items-start justify-end gap-1 leading-none">
                      <span className="font-heading text-6xl font-black tracking-tight sm:text-8xl">35</span>
                      <span className="pt-3 text-2xl font-bold sm:pt-5 sm:text-4xl">%</span>
                    </div>
                    <p className="-mt-2 font-heading text-3xl font-black leading-none sm:text-5xl">OFF</p>
                  </div>

                  <div className="relative flex h-28 w-24 items-center justify-center sm:h-36 sm:w-32">
                    <div className="absolute inset-x-2 bottom-0 h-12 rounded-[1.1rem] bg-orange-900/15 blur-md"></div>
                    <div className="absolute bottom-1 h-24 w-16 rounded-[1.1rem] bg-[#53b8ff] shadow-[0_10px_22px_rgba(0,0,0,0.18)] sm:h-28 sm:w-20"></div>
                    <div className="absolute bottom-1 left-1/2 h-20 w-14 -translate-x-1/2 rounded-t-[1rem] rounded-b-[0.8rem] bg-[#f6f8fb] shadow-[0_10px_18px_rgba(0,0,0,0.14)] sm:h-24 sm:w-16"></div>
                    <Icon
                      icon="mdi:airplane"
                      className="absolute bottom-10 right-3 rotate-[18deg] text-[2.5rem] text-white sm:bottom-12 sm:right-5 sm:text-5xl"
                    />
                    <div className="absolute right-0 top-1 h-4 w-4 rounded-full bg-[#ffd27f] shadow-sm sm:h-5 sm:w-5"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="why-choose" className="mt-8 px-2 py-6 sm:px-4 lg:px-0 lg:py-10">
            <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
              <div className="relative mx-auto w-full max-w-[480px]">
                <div className="absolute left-0 top-7 h-28 w-24 rounded-2xl bg-[#f47a2b] sm:h-36 sm:w-28"></div>
                <img
                  src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80"
                  alt="Travel destination"
                  className="relative z-10 h-[240px] w-[82%] rounded-[1.35rem] object-cover shadow-[0_18px_35px_rgba(15,23,42,0.18)] sm:h-[290px]"
                />
                <div className="relative z-20 -mt-20 ml-auto w-[54%] rounded-[1.15rem] bg-white p-2 shadow-[0_18px_35px_rgba(15,23,42,0.14)] ring-1 ring-slate-100 sm:-mt-24 sm:w-[58%] sm:p-3">
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80"
                    alt="Traveller portrait"
                    className="h-28 w-full rounded-[0.9rem] object-cover sm:h-36"
                  />
                </div>
              </div>

              <div className="max-w-xl">
                <p className="font-heading text-xs font-extrabold uppercase tracking-[0.25em] text-[#f18b6f]">
                  Why Choose Us
                </p>
                <h3 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-brand-900 sm:text-5xl">
                  We Make Every Journey Feel Effortless
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-7 text-slate-500 sm:text-base">
                  From destination planning to final booking, we keep every step simple, fast, and reliable. You get
                  curated travel options, responsive support, and better value in one place.
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    {
                      title: 'Best Price Guarantee',
                      text: 'Competitive rates with transparent pricing for every package.',
                      icon: 'mdi:tag-check',
                    },
                    {
                      title: 'Verified Reviews',
                      text: 'Real traveler feedback to help you choose with confidence.',
                      icon: 'mdi:account-check',
                    },
                    {
                      title: 'Seamless Booking',
                      text: 'A smooth booking flow designed to save time and reduce friction.',
                      icon: 'mdi:calendar-check',
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_12px_24px_rgba(15,23,42,0.06)]"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2f7ef7]">
                        <Icon icon={item.icon} className="text-2xl" />
                      </div>
                      <div>
                        <h4 className="font-heading text-lg font-extrabold text-brand-900">{item.title}</h4>
                        <p className="mt-1 text-sm leading-6 text-slate-500">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  )
}

export default App
