import { ArrowRight, Clock, MapPin, Phone, Star, Utensils } from "lucide-react";
import { Link } from "react-router-dom";
import feastImage from "@/assets/pannas-south-indian-feast.jpg";
import { Button } from "@/components/ui/button";
import StickyWhatsApp from "@/components/StickyWhatsApp";
import Footer from "@/components/Footer";
import { menuHighlights } from "@/data/menu";

const reviews = [
  "Both quality and quantity of food served at the given price was commendable.",
  "A small place that offers decent South Indian food at affordable rates.",
  "The service and behavior of the staff were very nice.",
];

const stats = [
  { label: "Google rating", value: "4.2" },
  { label: "Reviews", value: "1.7K+" },
  { label: "Per person", value: "₹1–200" },
];

const GoogleLogo = () => (
  <svg aria-label="Google" viewBox="0 0 272 92" className="h-6 w-20" role="img">
    <path fill="#4285F4" d="M115.75 47.18c0-3.09-.28-6.06-.79-8.93H72v16.89h24.55c-1.06 5.7-4.27 10.53-9.09 13.76v11.24h14.72c8.61-7.93 13.57-19.61 13.57-32.96z" />
    <path fill="#34A853" d="M72 92c12.28 0 22.58-4.07 30.1-11.03L87.38 69.73c-4.08 2.73-9.3 4.34-15.38 4.34-11.86 0-21.9-8-25.49-18.75H31.3v11.6C38.78 81.77 54.15 92 72 92z" />
    <path fill="#FBBC05" d="M46.51 55.32A27.65 27.65 0 0 1 45.05 46c0-3.23.52-6.37 1.46-9.32v-11.6H31.3A45.92 45.92 0 0 0 26.4 46c0 7.42 1.78 14.43 4.9 20.92l15.21-11.6z" />
    <path fill="#EA4335" d="M72 17.93c6.68 0 12.68 2.3 17.39 6.81l13.04-13.04C94.55 4.35 84.25 0 72 0 54.15 0 38.78 10.23 31.3 25.08l15.21 11.6C50.1 25.93 60.14 17.93 72 17.93z" />
    <path fill="currentColor" d="M142.5 69.5c-12.1 0-21.9-9.2-21.9-22.1s9.8-22.1 21.9-22.1c6.7 0 11.5 2.6 15.1 6l-4.3 4.3c-2.6-2.5-6.1-4.4-10.8-4.4-8.8 0-15.6 7.1-15.6 16.2s6.8 16.2 15.6 16.2c5.7 0 9-2.3 11.1-4.4 1.7-1.7 2.8-4.1 3.2-7.4h-14.3V46h20.1c.2 1.1.3 2.4.3 3.8 0 4.5-1.2 10-5.2 14-3.9 4-8.9 5.7-15.2 5.7zM182.7 69.5c-8.9 0-16.1-6.8-16.1-16.2s7.2-16.2 16.1-16.2 16.1 6.8 16.1 16.2-7.2 16.2-16.1 16.2zm0-5.6c4.9 0 9.2-4 9.2-10.6s-4.3-10.6-9.2-10.6-9.2 4-9.2 10.6 4.3 10.6 9.2 10.6zM218.1 69.5c-8.9 0-16.1-6.8-16.1-16.2s7.2-16.2 16.1-16.2 16.1 6.8 16.1 16.2-7.2 16.2-16.1 16.2zm0-5.6c4.9 0 9.2-4 9.2-10.6s-4.3-10.6-9.2-10.6-9.2 4-9.2 10.6 4.3 10.6 9.2 10.6zM254.2 38v28.9c0 11.9-7 16.8-15.3 16.8-7.8 0-12.5-5.2-14.3-9.5l6-2.5c1.1 2.6 3.8 5.7 8.3 5.7 5.4 0 8.8-3.3 8.8-9.6v-2.3h-.2c-1.6 2-4.7 3.9-8.7 3.9-8.2 0-15.7-7.2-15.7-16.1 0-9 7.5-16.2 15.7-16.2 3.9 0 7 1.7 8.7 3.8h.2V38h6.5zm-14.8 25.9c4.9 0 8.8-4.1 8.8-10.5s-3.9-10.7-8.8-10.7c-4.9 0-9.2 4.2-9.2 10.7 0 6.4 4.3 10.5 9.2 10.5z" />
  </svg>
);

const Index = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#top" className="font-display text-xl font-black tracking-normal text-primary" aria-label="Panna's South Indian Bistro home">
            Panna's
          </a>
          <div className="hidden items-center gap-7 text-sm font-bold text-muted-foreground md:flex">
            <Link className="transition-colors hover:text-primary" to="/menu">Menu</Link>
            <a className="transition-colors hover:text-primary" href="#story">Soul</a>
            <Link className="transition-colors hover:text-primary" to="/reserve">Reserve a table</Link>
          </div>
          <Button variant="spice" size="sm" asChild>
            <a href="tel:08697763880">Call</a>
          </Button>
        </div>
      </nav>

      <section id="top" className="relative flex min-h-[94vh] items-end pt-24 lg:min-h-screen">
        <div className="absolute inset-0 bg-hero-warm" />
        <img
          src={feastImage}
          alt="South Indian dosa, idli, vada, chutney and sambar served on banana leaf at Panna's South Indian Bistro"
          className="absolute inset-0 h-full w-full object-cover mix-blend-multiply opacity-70"
          width={1600}
          height={1100}
        />
        <div className="absolute inset-0 texture-grain opacity-40" />
        <div className="absolute left-[12%] top-[24%] hidden h-32 w-10 rounded-full border border-coconut/45 opacity-70 blur-[1px] motion-safe:animate-steam-rise md:block" />
        <div className="absolute left-[18%] top-[18%] hidden h-40 w-12 rounded-full border border-coconut/35 opacity-60 blur-[1px] motion-safe:animate-steam-rise md:block [animation-delay:1.2s]" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-10 px-5 pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-16">
          <div className="max-w-4xl animate-reveal-up text-primary-foreground">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-coconut/45 bg-coconut/15 px-4 py-2 text-sm font-extrabold backdrop-blur-md">
              <Utensils className="h-4 w-4" /> Behala's vegetarian South Indian table
            </p>
            <h1 className="font-display text-5xl font-black leading-[0.92] tracking-normal sm:text-7xl lg:text-8xl">
              Panna's South Indian Bistro
            </h1>
            <p className="mt-7 max-w-2xl text-lg font-semibold leading-8 text-primary-foreground/90 sm:text-xl">
              Crisp dosas, cloud-soft idlis, lively chutneys and warm service in a compact Kolkata bistro made for everyday cravings.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="hero" size="xl" asChild>
                <Link to="/menu">Explore full menu <ArrowRight className="h-5 w-5" /></Link>
              </Button>
              <Button variant="leaf" size="xl" asChild>
                <a href="https://www.google.com/maps/search/?api=1&query=Panna's%20South%20Indian%20Bistro%20Brahmo%20Samaj%20Rd%20Behala%20Kolkata" target="_blank" rel="noreferrer">
                  Get directions
                </a>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 animate-reveal-up [animation-delay:180ms]">
            {stats.map((stat) => (
              <div key={stat.label} className="border border-coconut/35 bg-coconut/16 p-4 text-primary-foreground backdrop-blur-xl">
                <div className="font-display text-3xl font-black">{stat.value}</div>
                <div className="mt-1 text-xs font-extrabold uppercase tracking-wide text-primary-foreground/75">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-foreground py-4 text-background">
        <div className="flex w-max gap-8 motion-safe:animate-marquee">
          {[...menuHighlights, ...menuHighlights].map((item, index) => (
            <span key={`${item}-${index}`} className="font-display text-2xl font-black whitespace-nowrap">
              {item} ·
            </span>
          ))}
        </div>
      </section>

      <section id="story" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-28">
        <div className="reveal-on-scroll">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-primary">The soul</p>
          <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-6xl">A bistro with the rhythm of a busy tawa.</h2>
        </div>
        <div className="reveal-on-scroll space-y-6 text-lg font-medium leading-9 text-muted-foreground">
          <p>
            Panna's is built around the joy of honest South Indian vegetarian food: fast, fragrant, affordable, and deeply comforting.
          </p>
          <p>
            From Brahmo Samaj Road in Behala, it brings together dependable taste, attentive staff, and the familiar theater of sambar, chutney, dosa and filter-coffee warmth.
          </p>
        </div>
      </section>

      <section id="menu" className="bg-leaf py-20 text-leaf-foreground lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="reveal-on-scroll max-w-2xl">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-accent">Menu highlights</p>
              <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-6xl">Crowd favourites, plated with character.</h2>
            </div>
            <div className="reveal-on-scroll max-w-sm space-y-4">
              <p className="text-base font-semibold leading-7 text-leaf-foreground/80">All-you-can-eat spirit, vegetarian options, and prices that keep regulars coming back.</p>
              <Link
                to="/menu"
                className="group inline-flex items-center gap-3 rounded-full border-2 border-accent bg-accent px-6 py-3 font-display text-base font-black uppercase tracking-wider text-accent-foreground shadow-warm transition-all duration-300 hover:gap-5 hover:bg-accent/90 hover:shadow-float"
              >
                <span>Open full menu</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {menuHighlights.map((item, index) => (
              <article key={item} className="reveal-on-scroll group border border-leaf-foreground/20 bg-leaf-foreground/9 p-5 shadow-warm backdrop-blur-sm transition-transform duration-300 hover:-translate-y-2">
                <span className="text-xs font-black uppercase tracking-[0.2em] text-accent">0{index + 1}</span>
                <h3 className="mt-8 min-h-16 font-display text-2xl font-black leading-tight">{item}</h3>
                <div className="mt-5 h-1 w-12 bg-accent transition-all duration-300 group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
        <div className="reveal-on-scroll overflow-hidden shadow-float">
          <img src={feastImage} alt="A generous South Indian vegetarian meal with dosa and chutneys" loading="lazy" width={1600} height={1100} className="h-full min-h-[420px] w-full object-cover transition-transform duration-700 hover:scale-105" />
        </div>
        <div className="reveal-on-scroll flex flex-col justify-center bg-card p-8 shadow-warm md:p-12">
          <div className="mb-5 flex flex-wrap items-center gap-3 text-brass">
            <span className="rounded-full bg-background px-3 py-2 text-foreground"><GoogleLogo /></span>
            {[1, 2, 3, 4].map((star) => <Star key={star} className="h-5 w-5 fill-current" />)}
            <Star className="h-5 w-5" />
            <span className="ml-2 font-black text-foreground">4.2 · 1,749 reviews</span>
          </div>
          <h2 className="font-display text-4xl font-black leading-tight sm:text-5xl">Loved for variety, value and consistent taste.</h2>
          <div className="mt-8 space-y-4">
            {reviews.map((review) => (
              <blockquote key={review} className="border-l-4 border-primary bg-background/65 p-5 text-lg font-semibold leading-8 text-muted-foreground">
                “{review}”
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="reveal-on-scroll">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-primary">Founder's vision</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-6xl">Make South Indian comfort feel personal, daily and generous.</h2>
          </div>
          <div className="reveal-on-scroll space-y-6 text-lg font-semibold leading-9 text-muted-foreground">
            <p>Panna's is imagined as a neighbourhood bistro where the first crackle of dosa batter, the warmth of sambar, and the care of the staff make every visit feel familiar.</p>
            <p>The vision is simple: honest vegetarian food, fair pricing, attentive service, and a table that welcomes students, families, office-goers and lifelong dosa lovers alike.</p>
          </div>
        </div>
      </section>

      <section id="visit" className="bg-foreground px-5 py-20 text-background lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="reveal-on-scroll">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-accent">Visit Panna's</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-6xl">Open today until 10 pm.</h2>
          </div>
          <div className="reveal-on-scroll grid gap-4 sm:grid-cols-2">
            <a className="border border-background/20 bg-background/8 p-6 transition-transform hover:-translate-y-1" href="https://www.google.com/maps/search/?api=1&query=Panna's%20South%20Indian%20Bistro%20Brahmo%20Samaj%20Rd%20Behala%20Kolkata" target="_blank" rel="noreferrer">
              <MapPin className="mb-5 h-7 w-7 text-accent" />
              <h3 className="font-display text-2xl font-black">Brahmo Samaj Rd</h3>
              <p className="mt-2 font-semibold text-background/75">Jele Para, Behala, Kolkata, West Bengal 700034</p>
            </a>
            <a className="border border-background/20 bg-background/8 p-6 transition-transform hover:-translate-y-1" href="tel:08697763880">
              <Phone className="mb-5 h-7 w-7 text-accent" />
              <h3 className="font-display text-2xl font-black">086977 63880</h3>
              <p className="mt-2 font-semibold text-background/75">Call for menu, timing and takeaway details.</p>
            </a>
            <div className="border border-background/20 bg-background/8 p-6 sm:col-span-2">
              <Clock className="mb-5 h-7 w-7 text-accent" />
              <h3 className="font-display text-2xl font-black">Affordable vegetarian South Indian dining</h3>
              <p className="mt-2 font-semibold text-background/75">Compact, lively, and ideal for dosa cravings with family or friends.</p>
            </div>
            <div className="overflow-hidden border border-background/20 bg-background/8 sm:col-span-2">
              <iframe
                title="Panna's South Indian Bistro location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3686.12769458061!2d88.31680089999999!3d22.4993917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027a111f03add3%3A0xfba922936ca2c1ee!2sPanna&#39;s%20South%20Indian%20Bistro!5e0!3m2!1sen!2sin!4v1777531839153!5m2!1sen!2sin"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[360px] w-full"
              />
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <StickyWhatsApp />
    </main>
  );
};

export default Index;