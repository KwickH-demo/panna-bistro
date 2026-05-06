import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import StickyWhatsApp from "@/components/StickyWhatsApp";

const PrivacyPolicy = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link to="/" className="font-display text-xl font-black text-primary">Panna's</Link>
          <div className="hidden items-center gap-7 text-sm font-bold text-muted-foreground md:flex">
            <Link className="transition-colors hover:text-primary" to="/menu">Menu</Link>
            <Link className="transition-colors hover:text-primary" to="/reserve">Reserve a table</Link>
          </div>
          <Button variant="spice" size="sm" asChild><a href="tel:08697763880">Call</a></Button>
        </div>
      </nav>
      <section className="mx-auto max-w-3xl px-5 pb-16 pt-32 lg:px-8">
        <Button variant="hero" size="sm" asChild className="mb-8 w-fit">
          <Link to="/"><ArrowLeft className="h-4 w-4" /> Home</Link>
        </Button>
        <h1 className="font-display text-5xl font-black leading-tight">Privacy Policy</h1>
        <div className="mt-8 space-y-5 text-base font-medium leading-8 text-muted-foreground">
          <p>Panna's South Indian Bistro ("we", "our") respects your privacy. This policy describes what information we collect when you use our website and how we handle it.</p>
          <h2 className="pt-2 font-display text-2xl font-black text-foreground">Information we collect</h2>
          <p>When you submit a reservation form, we collect your name, phone number, preferred date, time, number of guests and any optional notes — solely for processing your table reservation via WhatsApp.</p>
          <h2 className="pt-2 font-display text-2xl font-black text-foreground">How we use it</h2>
          <p>Reservation details are sent directly to our WhatsApp business number to confirm and manage your booking. We do not sell, rent or share your data with third parties for marketing.</p>
          <h2 className="pt-2 font-display text-2xl font-black text-foreground">Cookies & analytics</h2>
          <p>This website may use minimal cookies for performance and analytics. You can disable cookies in your browser settings without affecting reservation functionality.</p>
          <h2 className="pt-2 font-display text-2xl font-black text-foreground">Contact</h2>
          <p>For any privacy questions, email <a className="text-primary" href="mailto:hello@pannassouthindianbistro.com">hello@pannassouthindianbistro.com</a> or call 086977 63880.</p>
        </div>
      </section>
      <Footer />
      <StickyWhatsApp />
    </main>
  );
};

export default PrivacyPolicy;
