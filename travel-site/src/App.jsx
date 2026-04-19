import { Icon } from '@iconify/react'

const packages = [
  {
    title: 'Everest Base Camp Trek: See the Majestic Mt. Everest',
    location: 'Annapurna, France',
    country: 'India',
    duration: '4 Days - 2 Nights',
    discount: '83% off',
    price: '$250',
    oldPrice: '$1500',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Maldives: The Travel and Experience of the Lifetime',
    location: 'Annapurna, France',
    country: 'India',
    duration: '4 Days - 2 Nights',
    discount: '83% off',
    price: '$250',
    oldPrice: '$1500',
    image:
      'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Experience the Incredible India With travelo',
    location: 'Annapurna, France',
    country: 'India',
    duration: '4 Days - 2 Nights',
    discount: '83% off',
    price: '$250',
    oldPrice: '$1500',
    image:
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80',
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

function App() {
  return (
    <div className="travel-shell font-body text-slate-700">
      <nav className="border-b border-blue-50 px-3 py-3 md:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Icon icon="solar:map-point-wave-bold" className="text-2xl text-brand-500" />
            <h1 className="font-heading text-xl font-bold text-brand-900">Travelo</h1>
          </div>
          <div className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
            <span>Home</span>
            <span>Destination</span>
            <span>Package</span>
            <span>Contact</span>
          </div>
          <button className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white shadow-soft">
            Login
          </button>
        </div>
      </nav>

      <section className="animate-floatUp px-3 pb-8 md:px-6 md:pb-56 lg:px-8">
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
                  key={mode.label}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${
                    mode.active ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Icon icon={mode.icon} className="text-base" />
                  {mode.label}
                </button>
              ))}
            </div>

            <div className="mt-4 w-full rounded-2xl border border-white/30 bg-white/15 p-4 shadow-2xl backdrop-blur-md md:absolute md:left-1/2 md:top-[76%] md:z-20 md:w-[92%] md:max-w-5xl md:-translate-x-1/2 md:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
                <button className="rounded-md bg-white px-4 py-1 text-sm font-semibold text-slate-700">One Way</button>
                <button className="rounded-md bg-brand-500 px-4 py-1 text-sm font-semibold text-white">Round Trip</button>
                <button className="rounded-md bg-white px-4 py-1 text-sm font-semibold text-slate-700">Multi City</button>
                <button className="ml-0 rounded-md bg-orange-500 px-4 py-1 text-sm font-semibold text-white md:ml-auto">
                  Premium Economy
                </button>
              </div>

              <div className="grid gap-3 md:grid-cols-[1.1fr_36px_1.1fr_1fr_1fr]">
                <div className="rounded-lg bg-white/95 p-3 shadow">
                  <p className="text-xs font-semibold uppercase text-slate-500">From</p>
                  <p className="font-heading text-2xl font-extrabold text-slate-800">NEW YORK</p>
                  <p className="text-xs text-slate-500">John F. Kennedy International...</p>
                </div>
                <div className="flex h-full items-center justify-center rounded-lg bg-white/95 text-2xl text-slate-500 shadow">
                  <Icon icon="mdi:swap-horizontal" />
                </div>
                <div className="rounded-lg bg-white/95 p-3 shadow">
                  <p className="text-xs font-semibold uppercase text-slate-500">To</p>
                  <p className="font-heading text-2xl font-extrabold text-slate-800">London</p>
                  <p className="text-xs text-slate-500">LCY, London City Airport</p>
                </div>
                <div className="rounded-lg bg-white/95 p-3 shadow">
                  <p className="font-heading text-4xl font-black text-brand-500">15</p>
                  <p className="font-heading text-2xl font-bold text-slate-800">December</p>
                  <p className="text-xs text-slate-500">Sunday 2025</p>
                </div>
                <div className="rounded-lg bg-white/95 p-3 shadow">
                  <p className="font-heading text-4xl font-black text-brand-500">15</p>
                  <p className="font-heading text-2xl font-bold text-slate-800">September</p>
                  <p className="text-xs text-slate-500">Tuesday, 2026</p>
                </div>
              </div>

              <div className="mt-4 flex justify-center">
                <button className="flex items-center gap-2 rounded-lg bg-brand-500 px-8 py-2 text-lg font-semibold text-white">
                  <Icon icon="mdi:magnify" className="text-xl" />
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl grid items-center gap-8 px-3 py-12 md:grid-cols-2 md:px-6 md:py-16 lg:px-8">
        <div className="relative">
          <div className="absolute -left-8 top-0 h-32 w-32 rounded-3xl bg-orange-500 md:-left-12 md:h-48 md:w-48"></div>
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
            alt="Travel Around The World"
            className="relative z-10 rounded-2xl object-cover shadow-lg h-80 w-full md:h-96"
          />
        </div>
        <div className="text-center md:text-left">
          <h2 className="font-heading text-3xl font-extrabold text-brand-900 md:text-5xl">Travel Around The World With Us</h2>
          <p className="mt-4 text-sm text-slate-600 md:text-base">
            Embark on a global adventure as we invite you to traverse the wonders of diverse cultures and breathtaking landscapes. Let us be your compass to an unforgettable journey.
          </p>
          <button className="mt-6 rounded-lg bg-brand-500 px-8 py-3 font-semibold text-white hover:shadow-soft">
            Explore Now →
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl grid items-center gap-10 px-3 pt-8 md:grid-cols-2 md:px-6 md:pt-12 lg:px-8">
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

      <section className="mx-auto max-w-6xl px-3 pt-8 md:px-6 md:pt-10 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 md:items-end">
          <h3 className="font-heading text-4xl font-extrabold text-brand-900 md:text-6xl">
            Popular <span className="text-orange-500">Destinations</span>
          </h3>
          <div className="md:justify-self-end">
            <p className="max-w-md text-sm text-slate-600 md:text-base">
              Explore some of the world's most sought-after travel spots, carefully curated for every kind of traveler.
            </p>
            <button className="mt-4 rounded-lg bg-brand-500 px-8 py-3 font-semibold text-white hover:shadow-soft">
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

      <section className="mx-auto max-w-6xl px-3 pt-12 md:px-6 lg:px-8">
        <div>
          <p className="text-center font-heading text-2xl font-semibold text-orange-400">Awesome Tour</p>
          <h3 className="mt-1 text-center font-heading text-5xl font-extrabold text-brand-900">
            Best <span className="text-orange-500">Holiday</span> Package
          </h3>
          <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-slate-500">
            Curabitur aliquet quam id dui posuere blandit. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Vestibulum ac diam sit.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {packages.map((trip) => (
              <article key={trip.title} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
                <img src={trip.image} alt={trip.title} className="h-52 w-full object-cover" />
                <div className="p-4">
                  <h4 className="font-heading text-3xl font-bold leading-tight text-slate-800">{trip.title}</h4>

                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                    <Icon icon="mdi:map-marker-outline" className="text-xl" />
                    <span>{trip.location}</span>
                  </div>
                  <p className="ml-7 text-sm text-slate-500">{trip.country}</p>

                  <div className="mt-3 flex items-center justify-between gap-2 border-y border-slate-100 py-3">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Icon icon="mdi:clock-outline" className="text-xl" />
                      <span>{trip.duration}</span>
                    </div>
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-500">{trip.discount}</span>
                  </div>

                  <div className="mt-3 flex items-end gap-2">
                    <p className="font-heading text-5xl font-extrabold text-slate-800">{trip.price}</p>
                    <p className="pb-1 text-base text-slate-400 line-through">{trip.oldPrice}</p>
                  </div>

                  <button className="mt-4 w-full rounded-xl bg-brand-500 py-3 text-lg font-semibold text-white">View Details</button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex justify-center gap-2">
            <span className="h-3 w-3 rounded-full bg-slate-200"></span>
            <span className="h-3 w-3 rounded-full bg-slate-200"></span>
            <span className="h-3 w-3 rounded-full bg-orange-400"></span>
            <span className="h-3 w-3 rounded-full bg-slate-200"></span>
            <span className="h-3 w-3 rounded-full bg-slate-200"></span>
          </div>

          <div className="mt-6 flex justify-center">
            <button className="rounded-lg bg-brand-500 px-12 py-3 text-2xl font-semibold text-white">View More</button>
          </div>

          <section className="mt-8 rounded-2xl border border-blue-100 p-6">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.3em] text-orange-500">About Travel</p>
            <h3 className="font-heading mt-2 text-3xl font-extrabold text-brand-900">
              World Best Travel Agency Since 2008
            </h3>
            <ul className="mt-4 space-y-2">
              {['Nature exploration setup', 'Custom vacation plans', 'Reliable support team'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                  <Icon icon="mdi:check-circle" className="text-lg text-brand-500" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="mt-5 rounded-full bg-brand-500 px-6 py-2 text-sm font-semibold text-white">Find Tours</button>
          </section>

          <section className="mt-8 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-400 p-6 text-white">
            <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-orange-100">
              Get Special Offer
            </p>
            <div className="mt-2 flex items-center justify-between">
              <h3 className="font-heading text-4xl font-black">35% OFF</h3>
              <Icon icon="streamline:travel-map-location-pin-bold" className="text-5xl text-orange-100" />
            </div>
            <button className="mt-4 rounded-full bg-white px-5 py-2 text-sm font-semibold text-orange-500">Open and Account</button>
          </section>

          <section className="mt-8 rounded-2xl border border-blue-100 p-6">
            <h3 className="font-heading text-3xl font-extrabold text-brand-900">Why Choose Us?</h3>
            <div className="mt-5 space-y-3">
              {[
                'Best Price Guarantee',
                'Verified Reviews',
                'Seamless Booking',
                '24/7 Customer Support',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-lg border border-blue-100 p-3">
                  <Icon icon="iconamoon:check-circle-1-fill" className="text-xl text-brand-500" />
                  <p className="text-sm font-semibold text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </div>
  )
}

export default App
