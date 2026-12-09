import {
  ArrowRightIcon,
  ChatBubbleIcon,
  EnvelopeClosedIcon,
  GitHubLogoIcon,
  LinkedInLogoIcon,
  MobileIcon,
} from "@radix-ui/react-icons";

// ---- Fill these in. ----
// Anything left empty ("") is hidden on the live site. While you run
// `npm run dev`, empty ones show as dimmed reminders so you don't forget.
const contact = {
  email: "parham.abdo@gmail.com",
  phone: "+1 778 682 2060",
  whatsapp: "+1 778 682 2060",
  github: "parhamabdolmohammadi",
  linkedin: "parham-abdolmohammadi", // the part after linkedin.com/in/
};

type Method = {
  label: string;
  value: string;
  /** Action text shown on the card (the address/number itself stays
   *  hidden; clicking the card takes the visitor there). */
  display: string;
  href: string;
  icon: typeof EnvelopeClosedIcon;
  /** Opens in a new tab (for websites, not email/phone). */
  external?: boolean;
};

const digitsOnly = (phone: string) => phone.replace(/[^\d]/g, "");

const methods: Method[] = [
  {
    label: "Email",
    value: contact.email,
    display: "Send me an email",
    href: `mailto:${contact.email}`,
    icon: EnvelopeClosedIcon,
  },
  {
    label: "Phone",
    value: contact.phone,
    display: "Give me a call",
    href: `tel:+${digitsOnly(contact.phone)}`,
    icon: MobileIcon,
  },
  {
    label: "WhatsApp",
    value: contact.whatsapp,
    display: "Chat on WhatsApp",
    href: `https://wa.me/${digitsOnly(contact.whatsapp)}`,
    icon: ChatBubbleIcon,
    external: true,
  },
  {
    label: "GitHub",
    value: contact.github,
    display: "See my code",
    href: `https://github.com/${contact.github}`,
    icon: GitHubLogoIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    value: contact.linkedin,
    display: "Connect with me",
    href: `https://www.linkedin.com/in/${contact.linkedin}`,
    icon: LinkedInLogoIcon,
    external: true,
  },
];

const isDev = process.env.NODE_ENV === "development";

const Contact = () => {
  const filled = methods.filter((method) => method.value);
  const missing = methods.filter((method) => !method.value);

  return (
    // The whole section uses the logo's blue-to-cyan gradient, with dark
    // text and dark cards on top so everything stays readable.
    <section
      id="contact"
      className="scroll-mt-16 bg-linear-to-r from-logo-from to-logo-to px-6 py-20 text-brand-foreground sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center">
          <p className="text-sm font-semibold tracking-widest uppercase opacity-75">
            Contact
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s work together
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-medium opacity-80">
            Have a role, a project, or just a question? Reach out any way you
            like and I&apos;ll get back to you.
          </p>
        </div>

        {/* Contact cards */}
        <ul className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filled.map(({ label, display, href, icon: Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                // Dark card on the gradient, lifts a little on hover
                className="group flex h-full items-center gap-4 rounded-2xl bg-background/90 p-5 text-foreground shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-logo-from to-logo-to text-brand-foreground">
                  <Icon width="20" height="20" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold tracking-wider text-foreground/55 uppercase">
                    {label}
                  </span>
                  <span className="block truncate font-semibold">
                    {display}
                  </span>
                </span>
                {/* Arrow: nudges right on hover to show it takes you somewhere */}
                <ArrowRightIcon
                  width="18"
                  height="18"
                  aria-hidden
                  className="shrink-0 text-logo-to transition-transform group-hover:translate-x-1"
                />
              </a>
            </li>
          ))}

          {/* Development only: reminders for details not filled in yet */}
          {isDev &&
            missing.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="flex items-center gap-4 rounded-2xl border-2 border-dashed border-brand-foreground/30 p-5 opacity-70"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-foreground/10">
                  <Icon width="20" height="20" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-semibold tracking-wider uppercase opacity-75">
                    {label}
                  </span>
                  <span className="block text-sm font-medium">
                    Add it in Contact.tsx (dev only)
                  </span>
                </span>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
