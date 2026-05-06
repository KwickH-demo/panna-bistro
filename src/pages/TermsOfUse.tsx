import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import StickyWhatsApp from "@/components/StickyWhatsApp";

const TermsOfUse = () => {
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
        <h1 className="font-display text-5xl font-black leading-tight">Terms of Use</h1>
        <div className="mt-8 space-y-5 text-base font-medium leading-8 text-muted-foreground">
          <p>By accessing this website, you agree to use it for lawful, personal and non-commercial purposes related to learning about Panna's South Indian Bistro, exploring our menu, and making table reservations.</p>
          <h2 className="pt-2 font-display text-2xl font-black text-foreground">Menu and pricing</h2>
          <p>Menu items, prices, and availability are indicative and may change without notice. The in-restaurant menu is the authoritative source.</p>
          <h2 className="pt-2 font-display text-2xl font-black text-foreground">Reservations</h2>
          <p>Reservations submitted through this website are sent to our WhatsApp number and are confirmed only after our team responds. We reserve the right to decline or reschedule reservations based on availability.</p>
          <h2 className="pt-2 font-display text-2xl font-black text-foreground">Intellectual property</h2>
          <p>All content, images, logos and designs on this website are the property of Panna's South Indian Bistro and may not be reproduced without permission.</p>
          <h2 className="pt-2 font-display text-2xl font-black text-foreground">Liability</h2>
          <p>The website is provided "as is" without warranties of any kind. We are not liable for any indirect or incidental damages arising from your use of this website.</p>
        </div>
      </section>
      <Footer />
      <StickyWhatsApp />
    </main>
  );
};

export default TermsOfUse;
