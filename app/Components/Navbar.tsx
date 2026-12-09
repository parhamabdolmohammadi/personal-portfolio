"use client";

import { Flex, Text } from "@radix-ui/themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  Cross1Icon,
  EnvelopeClosedIcon,
  HamburgerMenuIcon,
} from "@radix-ui/react-icons";
import { useEffect, useState } from "react";

const links = [
  { href: "/Home", label: "Home", description: "Back to the start" },
  { href: "/Projects", label: "Projects", description: "Things I've built" },
  {
    href: "/Certifications",
    label: "Certifications",
    description: "Courses & credentials",
  },
  { href: "/Home#about", label: "About", description: "Who I am" },
  { href: "/Home#contact", label: "Contact", description: "Get in touch" },
];

const contactHref = "/Home#contact";

const Navbar = () => {
  return (
    <Flex
      justify="between"
      align="center"
      px="5"
      py="3"
      className="sticky top-0 z-30 border-b border-foreground/10"
    >
      {/* Blurred see-through background. It lives on its own layer because
          putting backdrop-blur on the navbar itself would trap the mobile
          menu's `position: fixed` overlay and panel inside the navbar box. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-background/80 backdrop-blur-md"
      />

      {/* Left: name + profession */}
      <Link href="/Home">
        <Flex direction="row">
          <Image src="/logo1.png" alt="Parham logo" width={120} height={30} />
          <Flex direction="column" display={{ initial: "none", sm: "flex" }}>
            <Text size="4" weight="bold">
              Parham Abdol Mohammadi
            </Text>
            <Text size="2" color="gray">
              Software Developer
            </Text>
          </Flex>
        </Flex>
      </Link>

      {/* Right: page links (tablet and up) */}
      <DesktopNav />

      {/* Right: hamburger + bottom menu (mobile) */}
      <MobileMenu />
    </Flex>
  );
};

const DesktopNav = () => {
  const pathname = usePathname();

  // Remembers the last link clicked, so links like "/Home#about" can be
  // highlighted too (the URL's #part isn't part of the pathname).
  // `path` is the page that link goes to: if the user later moves to another
  // page (e.g. with the Back button), we fall back to matching the pathname.
  const [clicked, setClicked] = useState<{ href: string; path: string } | null>(
    null,
  );

  const isActive = (href: string) =>
    clicked && clicked.path === pathname
      ? clicked.href === href
      : pathname === href;

  const onClick = (href: string) =>
    setClicked({ href, path: href.split("#")[0] });

  const pageLinks = links.filter((link) => link.href !== contactHref);
  const contact = links.find((link) => link.href === contactHref)!;

  return (
    <Flex display={{ initial: "none", sm: "flex" }} align="center" gap="4">
      <nav className="flex items-center gap-1">
        {pageLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => onClick(link.href)}
            aria-current={isActive(link.href) ? "page" : undefined}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
              isActive(link.href)
                ? "bg-foreground/10 text-foreground"
                : "text-foreground/70 hover:bg-foreground/5 hover:text-foreground"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Contact: highlighted button in the logo color */}
      <Link
        href={contact.href}
        onClick={() => onClick(contact.href)}
        className="flex items-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-medium text-brand-foreground shadow-sm transition-opacity hover:opacity-90 active:opacity-80"
      >
        <EnvelopeClosedIcon width="16" height="16" />
        {contact.label}
      </Link>
    </Flex>
  );
};

const MobileMenu = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // While the menu is open: stop the page behind it from scrolling,
  // and let the Escape key close it.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <Flex display={{ initial: "flex", sm: "none" }}>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-brand px-4 py-2 font-medium text-brand-foreground transition-opacity hover:opacity-90 active:opacity-80"
        >
          <HamburgerMenuIcon width="18" height="18" />
          Menu
        </button>
      </Flex>

      {/* Dark background behind the menu (tap it to close) */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Menu that slides up from the bottom */}
      <div
        role="dialog"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-x-0 bottom-0 z-50 rounded-t-2xl bg-background p-6 shadow-lg transition-transform duration-300 md:hidden ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        {/* Header: close button on the left, "Menu" title on the right */}
        <Flex justify="between" align="center" mb="4">
          <Text size="5" weight="bold">
            Menu
          </Text>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-xl border border-foreground/15 px-4 py-2 font-medium transition-colors hover:bg-foreground/5"
          >
            <Cross1Icon width="14" height="14" />
            Close
          </button>
        </Flex>

        {/* 2-column grid: the first link (Home) spans both columns */}
        <div className="grid grid-cols-2 gap-3">
          {links.map((link, index) => {
            const isFirst = index === 0;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl border px-4 text-center transition-colors ${
                  isFirst ? "col-span-2 py-6" : "py-4"
                } ${
                  isActive
                    ? "border-foreground/40 bg-foreground/10"
                    : "border-foreground/15 hover:bg-foreground/5"
                }`}
              >
                <Flex direction="column" gap="1">
                  <Text
                    size={isFirst ? "6" : "4"}
                    weight={isActive ? "bold" : "regular"}
                  >
                    {link.label}
                  </Text>
                  <Text size={isFirst ? "2" : "1"} color="gray">
                    {link.description}
                  </Text>
                </Flex>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Navbar;
