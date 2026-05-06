import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CalendarDays, Gift, Users } from "lucide-react";
import { z } from "zod";
import reserveImage from "@/assets/kerala-backwaters-reserve.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import StickyWhatsApp from "@/components/StickyWhatsApp";
import Footer from "@/components/Footer";
import { createWhatsAppUrl } from "@/lib/whatsapp";

const reservationSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80, "Name is too long"),
  phone: z.string().trim().regex(/^[0-9+\-\s]{8,18}$/, "Enter a valid phone number"),
  date: z.string().trim().min(1, "Date is required"),
  time: z.string().trim().min(1, "Time is required"),
  guests: z.string().trim().min(1, "Guests are required").max(2, "Maximum 99 guests"),
  note: z.string().trim().max(240, "Note is too long").optional(),
});

const offers = [
  { icon: Users, title: "Family dosa table", text: "Reserve for 4+ guests and ask for family-style dosa recommendations." },
  { icon: Gift, title: "Sweet lassi pairing", text: "Add chilled lassi to any table booking for a refreshing finish." },
  { icon: CalendarDays, title: "Weekday comfort slot", text: "Early evening reservations are best for a calmer dine-in experience." },
];

const Reserve = () => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      phone: String(form.get("phone") || ""),
      date: String(form.get("date") || ""),
      time: String(form.get("time") || ""),
      guests: String(form.get("guests") || ""),
      note: String(form.get("note") || ""),
    };

    const result = reservationSchema.safeParse(payload);
    if (!result.success) {
      setErrors(Object.fromEntries(result.error.issues.map((issue) => [issue.path[0], issue.message])));
      return;
    }

    setErrors({});
    const message = `Reservation request for Panna's South Indian Bistro\nName: ${result.data.name}\nPhone: ${result.data.phone}\nDate: ${result.data.date}\nTime: ${result.data.time}\nGuests: ${result.data.guests}\nNote: ${result.data.note || "None"}`;
    window.open(createWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link to="/" className="font-display text-xl font-black text-primary" aria-label="Back to Panna's home">Panna's</Link>
          <div className="hidden items-center gap-7 text-sm font-bold text-muted-foreground md:flex">
            <Link className="transition-colors hover:text-primary" to="/menu">Menu</Link>
            <Link className="transition-colors hover:text-primary" to="/#story">Soul</Link>
            <Link className="text-primary" to="/reserve">Reserve a table</Link>
          </div>
          <Button variant="spice" size="sm" asChild><a href="tel:08697763880">Call</a></Button>
        </div>
      </nav>

      <section className="relative grid min-h-screen items-end pt-24 text-primary-foreground lg:grid-cols-[0.95fr_1.05fr]">
        <div className="absolute inset-0 bg-hero-warm lg:hidden" />
        <div className="relative z-10 px-5 pb-10 lg:px-12 xl:pl-[calc((100vw-80rem)/2+2rem)]">
          <Button variant="hero" size="sm" asChild className="mb-8 w-fit"><Link to="/"><ArrowLeft className="h-4 w-4" /> Home</Link></Button>
          <p className="mb-4 text-sm font-black uppercase tracking-[0.2em] text-accent">Reserve a table</p>
          <h1 className="font-display text-5xl font-black leading-[0.95] text-primary sm:text-7xl lg:text-8xl">Bring your people to Panna's.</h1>
          <p className="mt-6 max-w-xl text-lg font-semibold leading-8 text-muted-foreground">Book ahead for dosa cravings, family visits and compact-table comfort in Behala.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:max-w-2xl">
            {offers.map((offer) => (
              <article key={offer.title} className="border border-border bg-card p-4 text-card-foreground shadow-warm">
                <offer.icon className="mb-4 h-6 w-6 text-primary" />
                <h2 className="font-display text-xl font-black">{offer.title}</h2>
                <p className="mt-2 text-sm font-semibold leading-6 text-muted-foreground">{offer.text}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="relative min-h-[520px] overflow-hidden lg:min-h-screen">
          <img src={reserveImage} alt="Kerala backwaters with coconut trees and a peaceful table setting for a South Indian dining reservation" width={1600} height={1000} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-foreground/25" />
        </div>
      </section>

      <section className="bg-foreground px-5 py-16 text-background lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="reveal-on-scroll">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-accent">WhatsApp booking</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-6xl">Submit, then confirm on WhatsApp.</h2>
          </div>
          <form onSubmit={handleSubmit} className="reveal-on-scroll grid gap-5 border border-background/20 bg-background/8 p-5 md:grid-cols-2 md:p-8">
            <div className="space-y-2"><Label htmlFor="name">Name</Label><Input id="name" name="name" className="bg-background text-foreground" />{errors.name && <p className="text-sm font-bold text-accent">{errors.name}</p>}</div>
            <div className="space-y-2"><Label htmlFor="phone">Phone</Label><Input id="phone" name="phone" className="bg-background text-foreground" />{errors.phone && <p className="text-sm font-bold text-accent">{errors.phone}</p>}</div>
            <div className="space-y-2"><Label htmlFor="date">Date</Label><Input id="date" name="date" type="date" className="bg-background text-foreground" />{errors.date && <p className="text-sm font-bold text-accent">{errors.date}</p>}</div>
            <div className="space-y-2"><Label htmlFor="time">Time</Label><Input id="time" name="time" type="time" className="bg-background text-foreground" />{errors.time && <p className="text-sm font-bold text-accent">{errors.time}</p>}</div>
            <div className="space-y-2 md:col-span-2"><Label htmlFor="guests">Guests</Label><Input id="guests" name="guests" type="number" min="1" max="20" className="bg-background text-foreground" />{errors.guests && <p className="text-sm font-bold text-accent">{errors.guests}</p>}</div>
            <div className="space-y-2 md:col-span-2"><Label htmlFor="note">Request</Label><Textarea id="note" name="note" className="bg-background text-foreground" placeholder="Dosa preference, celebration, or seating note" />{errors.note && <p className="text-sm font-bold text-accent">{errors.note}</p>}</div>
            <Button variant="spice" size="xl" className="md:col-span-2" type="submit">Send reservation on WhatsApp</Button>
          </form>
        </div>
      </section>
      <Footer />
      <StickyWhatsApp />
    </main>
  );
};

export default Reserve;
