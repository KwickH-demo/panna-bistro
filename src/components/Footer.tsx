import { Link } from "react-router-dom";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons/SocialIcons";
import { createWhatsAppUrl } from "@/lib/whatsapp";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-foreground text-background" aria-labelledby="site-footer-heading">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-4 lg:px-8 lg:py-16">
        <div className="lg:col-span-2">
          <h2 id="site-footer-heading" className="font-display text-3xl font-black text-accent">
            Panna's South Indian Bistro
          </h2>
          <p className="mt-3 max-w-md font-display text-lg italic text-background/80">
            “Crisp dosas, warm sambar, honest hospitality — South Indian comfort, every day.”
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Panna's South Indian Bistro on Facebook"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-background/25 bg-background/5 text-background transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Panna's South Indian Bistro on Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-background/25 bg-background/5 text-background transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={createWhatsAppUrl("Namaste Panna's, I'd like to know more about the menu and reservations.")}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with Panna's South Indian Bistro on WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-background/25 bg-background/5 text-background transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg font-black text-accent">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm font-semibold text-background/85">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>Brahmo Samaj Rd, Jele Para, Behala, Kolkata, West Bengal 700034</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-accent" />
              <a href="tel:08697763880" className="hover:text-accent">086977 63880</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-accent" />
              <a href="mailto:hello@pannassouthindianbistro.com" className="hover:text-accent">
                hello@pannassouthindianbistro.com
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>Mon–Sun · 8:00 AM – 10:00 PM</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-black text-accent">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm font-semibold text-background/85">
            <li><Link to="/menu" className="hover:text-accent">Menu</Link></li>
            <li><Link to="/reserve" className="hover:text-accent">Reserve a table</Link></li>
            <li><Link to="/about" className="hover:text-accent">About</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-accent">Privacy Policy</Link></li>
            <li><Link to="/terms-of-use" className="hover:text-accent">Terms of Use</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-background/15">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-5 py-5 text-xs font-semibold text-background/70 sm:flex-row sm:items-center lg:px-8">
          <p>© {year} Panna's South Indian Bistro. All rights reserved.</p>
          <p>Authentic South Indian vegetarian dining in Behala, Kolkata.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
