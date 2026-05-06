import { Link } from "react-router-dom";
import { ArrowLeft, Leaf, Star } from "lucide-react";
import feastImage from "@/assets/pannas-south-indian-feast.jpg";
import { Button } from "@/components/ui/button";
import { menuCategories, menuHighlights, menuItemCount } from "@/data/menu";
import StickyWhatsApp from "@/components/StickyWhatsApp";
import Footer from "@/components/Footer";

const Menu = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link to="/" className="font-display text-xl font-black text-primary" aria-label="Back to Panna's home">
            Panna's
          </Link>
          <div className="hidden items-center gap-7 text-sm font-bold text-muted-foreground md:flex">
            <Link className="text-primary" to="/menu">Menu</Link>
            <Link className="transition-colors hover:text-primary" to="/#story">Soul</Link>
            <Link className="transition-colors hover:text-primary" to="/reserve">Reserve a table</Link>
          </div>
          <Button variant="spice" size="sm" asChild>
            <a href="tel:08697763880">Call</a>
          </Button>
        </div>
      </nav>

      <section className="relative min-h-[72vh] pt-24 text-primary-foreground">
        <div className="absolute inset-0 bg-hero-warm" />
        <img src={feastImage} alt="Panna's South Indian Bistro menu spread with dosa, idli, vada, chutney and sambar" width={1600} height={1100} className="absolute inset-0 h-full w-full object-cover mix-blend-multiply opacity-65" />
        <div className="absolute inset-0 texture-grain opacity-35" />
        <div className="relative z-10 mx-auto flex min-h-[62vh] max-w-7xl flex-col justify-end px-5 pb-12 lg:px-8">
          <Button variant="hero" size="sm" asChild className="mb-8 w-fit">
            <Link to="/"><ArrowLeft className="h-4 w-4" /> Home</Link>
          </Button>
          <p className="mb-4 text-sm font-black uppercase tracking-[0.2em] text-accent">Panna's South Indian Bistro</p>
          <h1 className="max-w-5xl font-display text-5xl font-black leading-[0.95] sm:text-7xl lg:text-8xl">Menu</h1>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="border border-coconut/35 bg-coconut/15 p-4 backdrop-blur-xl"><span className="font-display text-3xl font-black">{menuItemCount}</span><p className="text-xs font-extrabold uppercase tracking-wide">Vegetarian items</p></div>
            <div className="border border-coconut/35 bg-coconut/15 p-4 backdrop-blur-xl"><span className="font-display text-3xl font-black">12</span><p className="text-xs font-extrabold uppercase tracking-wide">Menu sections</p></div>
            <div className="border border-coconut/35 bg-coconut/15 p-4 backdrop-blur-xl"><span className="font-display text-3xl font-black">₹49+</span><p className="text-xs font-extrabold uppercase tracking-wide">Starting price</p></div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-foreground py-4 text-background">
        <div className="flex w-max gap-8 motion-safe:animate-marquee">
          {[...menuHighlights, ...menuHighlights].map((item, index) => (
            <span key={`${item}-${index}`} className="whitespace-nowrap font-display text-2xl font-black">{item} ·</span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-3xl reveal-on-scroll">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-primary">Full vegetarian menu</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-6xl">From paper-crisp dosas to soft idlis and cooling lassi.</h2>
          </div>
          <p className="max-w-sm text-base font-semibold leading-7 text-muted-foreground reveal-on-scroll">Every listed item is vegetarian and served in the familiar South Indian comfort style Panna's is known for.</p>
        </div>

        <div className="space-y-12">
          {menuCategories.map((category) => (
            <section key={category.category} className="reveal-on-scroll scroll-mt-24">
              <div className="mb-5 flex items-center justify-between border-b border-border pb-3">
                <h2 className="font-display text-3xl font-black text-primary">{category.category}</h2>
                <span className="text-sm font-black text-muted-foreground">{category.items.length} items</span>
              </div>
              <div className="grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-3">
                {category.items.map((item) => (
                  <article key={`${category.category}-${item.name}`} className="border border-primary/15 bg-transparent p-5 shadow-warm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-coconut/30">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-xl font-black leading-tight">{item.name}</h3>
                      <span className="shrink-0 font-black text-primary">{item.price}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-leaf px-3 py-1 text-xs font-black text-leaf-foreground"><Leaf className="h-3 w-3" /> Vegetarian</span>
                      {item.popular && <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-black text-accent-foreground"><Star className="h-3 w-3 fill-current" /> Popular</span>}
                    </div>
                    {item.description && <p className="mt-4 text-sm font-semibold leading-6 text-muted-foreground">{item.description}</p>}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
      <Footer />
      <StickyWhatsApp />
    </main>
  );
};

export default Menu;
