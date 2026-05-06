import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import StickyWhatsApp from "@/components/StickyWhatsApp";
import feastImage from "@/assets/pannas-south-indian-feast.jpg";

const About = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link to="/" className="font-display text-xl font-black text-primary">Panna's</Link>
          <div className="hidden items-center gap-7 text-sm font-bold text-muted-foreground md:flex">
            <Link className="transition-colors hover:text-primary" to="/menu">Menu</Link>
            <Link className="transition-colors hover:text-primary" to="/#story">Soul</Link>
            <Link className="transition-colors hover:text-primary" to="/reserve">Reserve a table</Link>
          </div>
          <Button variant="spice" size="sm" asChild><a href="tel:08697763880">Call</a></Button>
        </div>
      </nav>

      <section className="mx-auto max-w-4xl px-5 pb-16 pt-32 lg:px-8">
        <Button variant="hero" size="sm" asChild className="mb-8 w-fit">
          <Link to="/"><ArrowLeft className="h-4 w-4" /> Home</Link>
        </Button>
        <p className="text-sm font-black uppercase tracking-[0.2em] text-primary">About</p>
        <h1 className="mt-4 font-display text-5xl font-black leading-tight sm:text-6xl">About Panna's South Indian Bistro</h1>
        <img src={feastImage} alt="Panna's South Indian vegetarian feast" className="mt-10 aspect-[16/9] w-full object-cover shadow-warm" />
        <div className="mt-10 space-y-6 text-lg font-semibold leading-9 text-muted-foreground">
          <p>
            Panna's South Indian Bistro is a neighbourhood vegetarian eatery on Brahmo Samaj Road, Behala, Kolkata —
            celebrating the timeless flavours of South India with crisp dosas, fluffy idlis, fragrant sambar and
            handcrafted chutneys.
          </p>
          <p>
            Born from a love for honest, affordable South Indian food, our bistro brings together traditional recipes,
            fresh ingredients and the warm hospitality that makes every guest feel like family. Whether you're a student
            grabbing a quick masala dosa, a family planning a weekend feast, or a dosa lover seeking the perfect ghee
            gunpowder bite — Panna's is your everyday comfort table.
          </p>
          <p>
            Our chefs prepare every plate with attention to detail: stone-ground batters, slow-simmered sambar, freshly
            grated coconut chutney, and authentic gunpowder spice blends. Every visit is an invitation to slow down and
            savour South India's most loved comfort dishes.
          </p>
          <h2 className="pt-4 font-display text-3xl font-black text-foreground">Our values</h2>
          <ul className="list-inside list-disc space-y-2">
            <li>100% vegetarian, freshly prepared every day.</li>
            <li>Affordable pricing for students, families and office-goers.</li>
            <li>Attentive, friendly service rooted in South Indian hospitality.</li>
            <li>Authentic regional flavours — from Kerala-style coconut chutney to Chettinad-spiced pulao.</li>
          </ul>
        </div>
      </section>
      <Footer />
      <StickyWhatsApp />
    </main>
  );
};

export default About;
