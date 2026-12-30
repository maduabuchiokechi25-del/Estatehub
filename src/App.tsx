
import {
  Search,
  MapPin,
  BedDouble,
  Bath,
  Heart,
  ArrowRight,
  ShieldCheck,
  Menu,
  Building2,
  KeyRound,
  House,
  UserRound,
  ChevronDown
} from 'lucide-react'

const properties = [
  {
    id: 1,
    title: 'Luxury 3 Bedroom Apartment',
    location: 'Lekki Phase 1, Lagos',
    price: '₦4,500,000',
    period: '/ year',
    beds: 3,
    baths: 3,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900',
    tag: 'FEATURED'
  },
  {
    id: 2,
    title: 'Modern 2 Bedroom Apartment',
    location: 'GRA Phase 2, Port Harcourt',
    price: '₦2,800,000',
    period: '/ year',
    beds: 2,
    baths: 2,
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900',
    tag: 'POPULAR'
  },
  {
    id: 3,
    title: 'Beautiful 4 Bedroom Duplex',
    location: 'Maitama, Abuja',
    price: '₦8,000,000',
    period: '/ year',
    beds: 4,
    baths: 4,
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900',
    tag: 'NEW'
  }
]

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800">

      <header className="sticky top-0 z-50 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 h-20 flex items-center justify-between">

          <a href="#" className="flex items-center gap-2">
            <div className="bg-emerald-800 text-white p-2.5 rounded-xl">
              <Building2 size={25} />
            </div>
            <span className="text-2xl font-extrabold tracking-tight">
              Estate<span className="text-emerald-700">Hub</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#home" className="text-emerald-800">Home</a>
            <a href="#properties" className="hover:text-emerald-700">Properties</a>
            <a href="#categories" className="hover:text-emerald-700">Categories</a>
            <a href="#agents" className="hover:text-emerald-700">For Agents</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button className="font-semibold text-sm px-4 py-3">
              Log in
            </button>
            <button className="bg-emerald-800 text-white rounded-lg px-5 py-3 font-semibold text-sm">
              Register
            </button>
          </div>

          <button className="md:hidden p-2" aria-label="Open menu">
            <Menu />
          </button>

        </div>
      </header>

      <main id="home">

        <section className="bg-[#F4F7F4]">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">

            <div>
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-xs font-bold mb-7">
                <ShieldCheck size={16} />
                YOUR TRUSTED PROPERTY MARKETPLACE
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-slate-900">
                Find a place
                <br />
                to call <span className="text-emerald-700">home.</span>
              </h1>

              <p className="mt-6 text-slate-600 text-lg leading-relaxed max-w-lg">
                Discover properties across Nigeria. Connect with trusted
                real estate agents and find the right home for your lifestyle.
              </p>

              <div className="mt-9 bg-white p-3 rounded-2xl shadow-lg border border-slate-100 flex flex-col sm:flex-row gap-3">

                <div className="flex-1 flex items-center gap-3 px-3 py-3">
                  <MapPin className="text-emerald-700" />
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-slate-500">
                      LOCATION
                    </label>
                    <input
                      placeholder="Where do you want to live?"
                      className="w-full outline-none text-sm mt-1"
                    />
                  </div>
                </div>

                <button className="bg-emerald-800 hover:bg-emerald-900 text-white px-7 py-4 rounded-xl flex items-center justify-center gap-2 font-bold">
                  <Search size={19} />
                  Search
                </button>

              </div>

              <div className="flex flex-wrap gap-6 mt-8 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-emerald-700" />
                  Trusted agents
                </span>
                <span className="flex items-center gap-2">
                  <House size={17} className="text-emerald-700" />
                  Verified listings
                </span>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200"
                alt="Beautiful modern luxury home"
                className="w-full h-[420px] lg:h-[520px] object-cover rounded-3xl"
              />

              <div className="absolute bottom-6 left-6 bg-white rounded-xl p-4 shadow-xl">
                <p className="text-xs text-slate-500 font-semibold">
                  FIND YOUR NEXT HOME
                </p>
                <p className="text-lg font-extrabold text-slate-900 mt-1">
                  Your journey starts here.
                </p>
              </div>
            </div>

          </div>
        </section>

        <section id="categories" className="max-w-7xl mx-auto px-5 lg:px-10 py-16">

          <div className="text-center mb-10">
            <p className="text-emerald-700 font-bold text-sm">EXPLORE ESTATEHUB</p>
            <h2 className="text-3xl font-extrabold mt-3">
              What are you looking for?
            </h2>
            <p className="text-slate-500 mt-3">
              Find the right property for your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

            {[
              { name: 'Properties for Rent', icon: KeyRound, desc: 'Find your next rental home.' },
              { name: 'Properties for Sale', icon: House, desc: 'Discover your dream property.' },
              { name: 'Commercial Properties', icon: Building2, desc: 'Find business spaces.' }
            ].map((item) => (
              <div key={item.name} className="border border-slate-200 rounded-2xl p-7 hover:border-emerald-600 hover:shadow-md transition">
                <div className="bg-emerald-50 text-emerald-800 w-14 h-14 rounded-xl flex items-center justify-center">
                  <item.icon size={27} />
                </div>
                <h3 className="font-bold text-lg mt-5">{item.name}</h3>
                <p className="text-sm text-slate-500 mt-2">{item.desc}</p>
                <a href="#properties" className="text-emerald-800 font-bold text-sm mt-5 inline-flex items-center gap-2">
                  Explore <ArrowRight size={16} />
                </a>
              </div>
            ))}

          </div>
        </section>

        <section id="properties" className="bg-[#F8FAF8] py-16">

          <div className="max-w-7xl mx-auto px-5 lg:px-10">

            <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
              <div>
                <p className="text-emerald-700 text-sm font-bold">HANDPICKED PROPERTIES</p>
                <h2 className="text-3xl font-extrabold mt-2">
                  Featured properties
                </h2>
                <p className="text-slate-500 mt-2">
                  Explore some of the finest properties available.
                </p>
              </div>
              <button className="text-emerald-800 font-bold flex items-center gap-2">
                View all <ArrowRight size={18} />
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

              {properties.map((property) => (
                <article key={property.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition">

                  <div className="relative">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-60 object-cover"
                    />
                    <span className="absolute top-4 left-4 bg-white text-emerald-800 text-xs font-extrabold px-3 py-2 rounded-lg">
                      {property.tag}
                    </span>
                    <button aria-label="Save property" className="absolute top-4 right-4 bg-white p-2.5 rounded-full shadow">
                      <Heart size={19} />
                    </button>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <MapPin size={15} className="text-emerald-700" />
                      {property.location}
                    </div>

                    <h3 className="font-extrabold text-lg mt-3">
                      {property.title}
                    </h3>

                    <div className="flex gap-5 mt-4 text-sm text-slate-500">
                      <span className="flex items-center gap-2">
                        <BedDouble size={17} /> {property.beds} Beds
                      </span>
                      <span className="flex items-center gap-2">
                        <Bath size={17} /> {property.baths} Baths
                      </span>
                    </div>

                    <div className="border-t mt-5 pt-5 flex items-center justify-between">
                      <div>
                        <span className="text-xl font-extrabold text-emerald-800">
                          {property.price}
                        </span>
                        <span className="text-xs text-slate-500">
                          {property.period}
                        </span>
                      </div>
                      <button className="bg-emerald-800 text-white p-3 rounded-xl" aria-label="View property">
                        <ArrowRight size={18} />
                      </button>
                    </div>

                  </div>
                </article>
              ))}

            </div>
          </div>
        </section>

        <section id="agents" className="max-w-7xl mx-auto px-5 lg:px-10 py-20">

          <div className="bg-emerald-900 rounded-3xl p-9 lg:p-14 text-white grid lg:grid-cols-2 gap-10 items-center">

            <div>
              <p className="text-emerald-300 text-sm font-bold">
                FOR REAL ESTATE PROFESSIONALS
              </p>
              <h2 className="text-3xl lg:text-4xl font-extrabold mt-4 leading-tight">
                Grow your property business with EstateHub.
              </h2>
              <p className="text-emerald-100 mt-5 leading-relaxed">
                Join our marketplace, showcase your properties,
                reach potential clients and manage your listings
                from one professional dashboard.
              </p>
              <button className="mt-8 bg-white text-emerald-900 px-7 py-4 rounded-xl font-extrabold flex items-center gap-3">
                Become an agent <ArrowRight size={19} />
              </button>
            </div>

            <div className="bg-white/10 rounded-2xl p-8 border border-white/10">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-700 p-4 rounded-xl">
                  <UserRound size={30} />
                </div>
                <div>
                  <h3 className="font-extrabold text-xl">Agent Dashboard</h3>
                  <p className="text-emerald-200 text-sm">
                    Everything in one place.
                  </p>
                </div>
              </div>
              <div className="mt-8 space-y-5 text-sm text-emerald-100">
                <p>✓ Publish property listings</p>
                <p>✓ Connect with potential clients</p>
                <p>✓ Track property views</p>
                <p>✓ Promote properties with boosts</p>
              </div>
            </div>

          </div>
        </section>

      </main>

      <footer className="bg-slate-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="flex flex-wrap justify-between gap-8">
            <div>
              <h2 className="text-2xl font-extrabold">
                Estate<span className="text-emerald-400">Hub</span>
              </h2>
              <p className="text-slate-400 text-sm mt-3 max-w-sm">
                Connecting Nigerians to better property opportunities.
                Find your next home with confidence.
              </p>
            </div>
            <div className="text-sm text-slate-400 space-y-3">
              <p className="font-bold text-white">Explore</p>
              <p>Properties</p>
              <p>Find an agent</p>
              <p>List a property</p>
            </div>
            <div className="text-sm text-slate-400 space-y-3">
              <p className="font-bold text-white">Company</p>
              <p>About us</p>
              <p>Contact</p>
              <p>Privacy policy</p>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-10 pt-7 text-center text-xs text-slate-500">
            © 2026 EstateHub. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  )
}

export default App
