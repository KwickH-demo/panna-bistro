import deepamAvatar from "@/assets/deepam-babu-avatar.png";
import { WhatsAppIcon } from "@/components/icons/SocialIcons";
import { createWhatsAppUrl } from "@/lib/whatsapp";

const StickyWhatsApp = () => {
  return (
    <a
      href={createWhatsAppUrl("Namaste Panna's South Indian Bistro, I would like to ask Deepam Babu about the menu and table availability.")}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border border-coconut/80 bg-leaf px-3 py-2 text-leaf-foreground shadow-float transition-transform hover:-translate-y-1"
      aria-label="Ask Deepam Babu on WhatsApp"
    >
      <span className="relative inline-flex">
        <img
          src={deepamAvatar}
          alt="Deepam Babu WhatsApp assistant for Panna's South Indian Bistro"
          width={768}
          height={768}
          loading="lazy"
          className="h-12 w-12 rounded-full bg-coconut object-cover"
        />
        <span className="absolute -bottom-1 -right-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md ring-2 ring-leaf">
          <WhatsAppIcon className="h-3.5 w-3.5" />
        </span>
      </span>
      <span className="hidden pr-2 text-sm font-black leading-tight sm:flex sm:items-center sm:gap-2">
        <WhatsAppIcon className="h-4 w-4" />
        <span>Ask<br />Deepam Babu</span>
      </span>
    </a>
  );
};

export default StickyWhatsApp;
