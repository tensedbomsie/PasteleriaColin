import { useState } from 'react'
import {
  Star,
  MapPin,
  Phone,
  Clock,
  Cake,
  Soup,
  CupSoda,
  Cookie,
  Sparkles,
  Quote,
  ArrowRight,
  Menu,
  X,
  Instagram,
  PartyPopper,
} from 'lucide-react'

import heroMain from './assets/cake-strawberry.jpg'
import heroSecondary from './assets/hero-cake-2.jpg'
import cakeGarden from './assets/hero-cake-1.jpg'
import cakeCelebration from './assets/gallery-cake-round.jpg'
import cakeFlan from './assets/cake-raspberry-slice.jpg'
import cakeFiesta from './assets/cake-fruit.jpg'
import aboutDough from './assets/about-dough.jpg'
import galleryCase from './assets/gallery-bakery-interior.jpg'
import galleryDetail from './assets/cake-strawberry-2.jpg'

const PHONE_DISPLAY = '(541) 525-5920'
const PHONE_TEL = 'tel:+15415255920'
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=1925+River+Rd,+Eugene,+OR+97404'
const INSTAGRAM_URL = 'https://www.instagram.com/pasteleriacolin_/'

const featuredCakes = [
  {
    image: cakeGarden,
    name: 'The Garden Party',
    blurb: 'Soft vanilla cake, whipped frosting, fresh blackberries and lilac blossoms — a favorite for spring showers.',
  },
  {
    image: cakeFiesta,
    name: 'The Fiesta',
    blurb: 'A bright crown of strawberries, kiwi and berries over cool, creamy cake — made for any celebración.',
  },
  {
    image: cakeFlan,
    name: "Abuela's Flan",
    blurb: 'Silky caramel flan, made the traditional way — a family recipe passed down for generations.',
  },
  {
    image: cakeCelebration,
    name: 'The Celebration',
    blurb: 'Rich chocolate drip, whipped cream swirls and fresh strawberries — for birthdays worth remembering.',
  },
]

const dailyFavorites = [
  { icon: Soup, name: 'Tamales', note: 'Best in town, made the traditional way' },
  { icon: Cake, name: 'Tres Leches Cake', note: 'Our signature, soaked to perfection' },
  { icon: Sparkles, name: "Abuela's Flan", note: 'Silky caramel custard' },
  { icon: CupSoda, name: 'Horchata', note: 'Cool, cinnamon-sweet, refreshing' },
  { icon: Cookie, name: 'Pan Dulce & Conchas', note: 'Fresh from the oven daily' },
  { icon: PartyPopper, name: 'Custom & Wedding Cakes', note: 'Made to order, any occasion' },
]

const reviews = [
  {
    name: 'Amy de Lorimier',
    role: 'Local Guide · 157 reviews',
    text: 'OMFG the flan is amazing! One of the best I have ever had! Can’t wait to try the tamales!',
    rotate: '-rotate-2',
  },
  {
    name: 'Ron Powers',
    role: 'Local Guide · 8 reviews',
    text: 'Some of the best tamales I’ve ever eaten. These are in a tie for the best tamales in Eugene. The cake? Super super good! Big THUMBS UP!',
    rotate: 'rotate-1',
  },
  {
    name: 'Skylar Bieber',
    role: '6 reviews',
    text: 'Best tamales in town, very affordable and the horchata is also delicious! Cake is amazing too. Great vibes here.',
    rotate: '-rotate-1',
  },
  {
    name: 'Mark Ensminger',
    role: 'Local Guide · 38 reviews',
    text: 'We swung in as it was Cinco De Mayo, and bought 15 Tamales, damn they were good. We will be going back for sure.',
    rotate: 'rotate-2',
  },
  {
    name: 'Nix Merrihew',
    role: '2 reviews',
    text: 'I called two days before my son’s 4th birthday party and they were so great to accommodate me. He wanted a Halloween theme — they totally killed it.',
    rotate: '-rotate-2',
  },
]

function ScallopDivider({ color, flip = false }: { color: string; flip?: boolean }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 600 24" preserveAspectRatio="none" className="h-6 w-full" style={{ color }}>
        <path
          d="M0,24 C0,10 12,0 25,0 C38,0 50,10 50,24 L0,24 Z"
          fill="currentColor"
          transform="scale(12,1)"
        />
      </svg>
    </div>
  )
}

function MobileMenu() {
  const [open, setOpen] = useState(false)
  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground"
        aria-label={open ? 'Close menu' : 'Open menu'}
      >
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>
      {open && (
        <div className="absolute left-0 right-0 top-16 border-b-2 border-dashed border-border bg-background px-6 py-5 shadow-lg">
          <div className="flex flex-col gap-3 text-base font-bold">
            <a href="#cakes" onClick={() => setOpen(false)}>Cakes</a>
            <a href="#menu" onClick={() => setOpen(false)}>Menu</a>
            <a href="#story" onClick={() => setOpen(false)}>Our Story</a>
            <a href="#gallery" onClick={() => setOpen(false)}>Gallery</a>
            <a href="#reviews" onClick={() => setOpen(false)}>Reviews</a>
            <a href="#visit" onClick={() => setOpen(false)}>Visit</a>
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b-2 border-dashed border-border bg-background/95 backdrop-blur">
        <nav className="container-tight flex h-18 items-center justify-between py-3">
          <a href="#" className="flex items-center gap-2 font-display text-2xl text-foreground">
            <Cake className="h-6 w-6 text-primary" />
            Pasteleria Colin
          </a>
          <div className="hidden items-center gap-7 text-sm font-bold text-foreground md:flex">
            <a href="#cakes" className="transition-colors hover:text-primary">Cakes</a>
            <a href="#menu" className="transition-colors hover:text-primary">Menu</a>
            <a href="#story" className="transition-colors hover:text-primary">Our Story</a>
            <a href="#gallery" className="transition-colors hover:text-primary">Gallery</a>
            <a href="#reviews" className="transition-colors hover:text-primary">Reviews</a>
            <a href="#visit" className="transition-colors hover:text-primary">Visit</a>
          </div>
          <div className="flex items-center gap-3">
            <a href={PHONE_TEL} className="btn-primary text-sm">
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">Order a Cake</span>
              <span className="sm:hidden">Call</span>
            </a>
            <MobileMenu />
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-background">
        <div className="container-tight pt-14 pb-20">
          <div className="grid items-center gap-14 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <span className="pill-kicker">
                <Sparkles className="h-3.5 w-3.5" />
                A Neighborhood Pastelería in Eugene, Oregon
              </span>
              <h1 className="mt-6 text-5xl leading-[1.05] text-foreground text-balance sm:text-6xl lg:text-7xl">
                Baked with family recipes, served with love.
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
                Tres leches soaked just right, tamales made the traditional way, and cakes built for
                whatever you're celebrating. Everything at Pasteleria Colin starts from someone's
                kitchen table, not a formula.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href={PHONE_TEL} className="btn-primary">
                  Order a Custom Cake
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#menu" className="btn-secondary">
                  See What's Fresh Today
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-2">
              <div className="relative mx-auto max-w-sm">
                <div className="overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src={heroMain}
                    alt="A slice of tres leches cake layered with cream and fresh strawberries"
                    className="aspect-[4/5] w-full object-cover"
                    loading="eager"
                  />
                </div>
                <div className="absolute -left-10 -bottom-10 w-40 rotate-[-8deg] overflow-hidden rounded-xl border-4 border-card shadow-xl sm:w-48">
                  <img
                    src={heroSecondary}
                    alt="A naked cake topped with fresh raspberries"
                    className="aspect-square w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="stamp-badge absolute -right-6 -top-6 rotate-[8deg]">
                  <span className="flex items-center gap-1 font-display text-2xl text-primary">
                    <Star className="h-4 w-4 fill-current" />
                    4.9
                  </span>
                  <span className="mt-1 text-[0.65rem] font-bold uppercase leading-tight tracking-wide text-muted-foreground">
                    96 Google
                    <br />
                    Reviews
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ScallopDivider color="var(--color-secondary)" />
      </section>

      {/* Featured Cakes */}
      <section id="cakes" className="bg-secondary/60">
        <div className="container-tight section-padding">
          <div className="max-w-xl">
            <span className="text-sm font-extrabold uppercase tracking-wider text-primary">Featured Cakes</span>
            <h2 className="mt-3 text-4xl text-foreground text-balance sm:text-5xl">Every slice tells a story</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From delicate naked cakes to bold celebration showstoppers, every cake is made to order, from scratch.
            </p>
          </div>

          <div className="mt-10 -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4">
            {featuredCakes.map((cake) => (
              <div key={cake.name} className="w-72 flex-none snap-start sm:w-80">
                <div className="overflow-hidden rounded-t-2xl rounded-b-md">
                  <img src={cake.image} alt={cake.name} className="aspect-[4/5] w-full object-cover" loading="lazy" />
                </div>
                <div className="rounded-b-2xl bg-card p-5 shadow-md">
                  <h3 className="font-display text-xl text-foreground">{cake.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cake.blurb}</p>
                  <span className="mt-3 inline-block text-xs font-bold uppercase tracking-wide text-accent">
                    Custom orders welcome
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-sm font-bold text-muted-foreground sm:hidden">
            ← swipe to see more →
          </p>
        </div>
      </section>

      {/* Custom Cake Orders */}
      <section className="bg-background">
        <div className="container-tight section-padding">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="text-sm font-extrabold uppercase tracking-wider text-primary">Custom Cake Orders</span>
              <h2 className="mt-3 text-4xl text-foreground text-balance sm:text-5xl">
                Tell us your vision. We'll bake it.
              </h2>
              <div className="mt-8 space-y-6 border-l-2 border-dashed border-primary/40 pl-6">
                {[
                  { title: 'Tell Us Your Vision', text: 'Call or stop by with your idea — theme, colors, size, whatever you’re picturing.' },
                  { title: 'Pick Your Flavors', text: 'Tres leches, tropical fruit, chocolate drip, flan and more — mix and match.' },
                  { title: 'We Bring It to Life', text: 'Baked fresh and decorated by hand, ready for pickup on your day.' },
                ].map((step, i) => (
                  <div key={step.title} className="relative">
                    <span className="absolute -left-[2.05rem] flex h-8 w-8 items-center justify-center rounded-full bg-primary font-display text-sm text-primary-foreground">
                      {i + 1}
                    </span>
                    <h3 className="font-display text-lg text-foreground">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                  </div>
                ))}
              </div>
              <a href={PHONE_TEL} className="btn-primary mt-8">
                <Phone className="h-4 w-4" />
                Call to Start Your Order
              </a>
            </div>

            <div className="ticket-card rotate-1 p-7">
              <Quote className="h-8 w-8 text-accent" />
              <p className="mt-3 font-display text-2xl leading-snug text-foreground text-balance">
                "My son wanted a Halloween-themed birthday. All I asked was that the decor match — they totally killed it."
              </p>
              <div className="mt-5 border-t border-dashed border-border pt-4">
                <div className="font-display text-lg text-foreground">Nix Merrihew</div>
                <div className="text-sm text-muted-foreground">Real custom order, Google Reviews</div>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
                🎃 4th Birthday, Halloween Theme
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Favorites */}
      <section id="menu" className="relative bg-primary text-primary-foreground">
        <ScallopDivider color="var(--color-background)" flip />
        <div className="container-tight py-16">
          <div className="max-w-xl">
            <span className="text-sm font-extrabold uppercase tracking-wider text-primary-foreground/70">
              Daily Favorites
            </span>
            <h2 className="mt-3 text-4xl text-balance sm:text-5xl">What's fresh today</h2>
          </div>
          <div className="mt-10 grid gap-x-12 gap-y-6 sm:grid-cols-2">
            {dailyFavorites.map((item) => (
              <div key={item.name} className="menu-row">
                <item.icon className="h-5 w-5 shrink-0 text-primary-foreground/80" />
                <span className="font-display text-lg">{item.name}</span>
                <span className="menu-line" />
                <span className="shrink-0 text-sm text-primary-foreground/70">{item.note}</span>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-sm font-bold text-primary-foreground/80">
            🌟 Flavors rotate daily — once we sell out, we sell out!
          </p>
        </div>
        <ScallopDivider color="var(--color-background)" />
      </section>

      {/* About / Story */}
      <section id="story" className="bg-background">
        <div className="container-tight section-padding">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl lg:max-w-none">
              <img
                src={aboutDough}
                alt="Hands kneading dough by hand on a floured counter"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <span className="text-sm font-extrabold uppercase tracking-wider text-primary">Our Story</span>
              <h2 className="mt-3 font-display text-3xl leading-snug text-foreground text-balance sm:text-4xl">
                Every recipe here comes from someone's kitchen table.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Pasteleria Colin is a family-run pastelería in Eugene, Oregon, built on recipes that
                were never written down — just remembered. Tamales for Cinco de Mayo, tres leches for
                Sunday dinner, flan that takes all day and disappears in minutes.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                We still do it the same way: from scratch, in small batches, with cakes for every
                celebration life throws at you — birthdays, quinceañeras, weddings, and everything
                in between.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { label: 'Google Rating', value: '4.9★' },
                  { label: 'Google Reviews', value: '96' },
                  { label: 'Recipe', value: 'Family' },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-muted p-4 text-center">
                    <div className="font-display text-2xl text-primary">{stat.value}</div>
                    <div className="mt-1 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="bg-secondary/60">
        <div className="container-tight section-padding">
          <div className="max-w-xl">
            <span className="text-sm font-extrabold uppercase tracking-wider text-primary">Gallery</span>
            <h2 className="mt-3 text-4xl text-foreground text-balance sm:text-5xl">Inside the bakery</h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
            <div className="polaroid -rotate-2 sm:col-span-2">
              <img src={galleryCase} alt="Pastry display case full of fresh croissants and baked goods" className="aspect-[16/10] w-full rounded-sm object-cover" loading="lazy" />
            </div>
            <div className="polaroid rotate-3">
              <img src={galleryDetail} alt="Close-up of a layered cake topped with fresh raspberries" className="aspect-square w-full rounded-sm object-cover" loading="lazy" />
            </div>
            <div className="polaroid rotate-1 col-span-2 sm:col-span-1">
              <img src={heroSecondary} alt="A naked cake topped with fresh raspberries" className="aspect-square w-full rounded-sm object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-background">
        <div className="container-tight section-padding">
          <div className="max-w-xl">
            <span className="text-sm font-extrabold uppercase tracking-wider text-primary">Reviews</span>
            <h2 className="mt-3 text-4xl text-foreground text-balance sm:text-5xl">
              Loved by Eugene, one slice at a time
            </h2>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <div key={review.name} className={`ticket-card p-6 ${review.rotate}`}>
                <Quote className="h-6 w-6 text-accent" />
                <p className="mt-3 text-base leading-relaxed text-foreground">"{review.text}"</p>
                <div className="mt-5 flex text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <div className="mt-3 border-t border-dashed border-border pt-3">
                  <div className="font-display text-base text-foreground">{review.name}</div>
                  <div className="text-xs text-muted-foreground">{review.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Us */}
      <section id="visit" className="bg-secondary/60">
        <div className="container-tight section-padding">
          <div className="ticket-card mx-auto max-w-3xl p-8 sm:p-10">
            <div className="text-center">
              <span className="text-sm font-extrabold uppercase tracking-wider text-primary">Visit Us</span>
              <h2 className="mt-3 text-4xl text-foreground text-balance sm:text-5xl">Come say hi</h2>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              <div className="text-center">
                <MapPin className="mx-auto h-6 w-6 text-primary" />
                <h3 className="mt-2 font-display text-lg text-foreground">Address</h3>
                <p className="mt-1 text-sm text-muted-foreground">1925 River Rd<br />Eugene, OR 97404</p>
              </div>
              <div className="text-center">
                <Clock className="mx-auto h-6 w-6 text-primary" />
                <h3 className="mt-2 font-display text-lg text-foreground">Hours</h3>
                <p className="mt-1 text-sm text-muted-foreground">Tue–Sat 10am–5pm<br />Sun 10am–3pm · Closed Mon</p>
              </div>
              <div className="text-center">
                <Phone className="mx-auto h-6 w-6 text-primary" />
                <h3 className="mt-2 font-display text-lg text-foreground">Phone</h3>
                <p className="mt-1 text-sm text-muted-foreground">{PHONE_DISPLAY}</p>
              </div>
            </div>
            <p className="mt-8 text-center text-sm font-bold text-muted-foreground">
              Popular flavors sell out early — swing by before 2:30pm for the best selection!
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <a href={PHONE_TEL} className="btn-primary">
                <Phone className="h-4 w-4" />
                Call to Order
              </a>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <MapPin className="h-4 w-4" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-dashed border-border bg-background">
        <div className="container-tight py-10">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2 font-display text-xl text-foreground">
              <Cake className="h-5 w-5 text-primary" />
              Pasteleria Colin
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-bold text-muted-foreground">
              <a href="#cakes" className="hover:text-primary">Cakes</a>
              <a href="#story" className="hover:text-primary">Our Story</a>
              <a href="#reviews" className="hover:text-primary">Reviews</a>
              <a href="#visit" className="hover:text-primary">Visit</a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary">
                <Instagram className="h-4 w-4" />
                @pasteleriacolin_
              </a>
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Pasteleria Colin. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
