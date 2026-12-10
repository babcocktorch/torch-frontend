"use client";

import Image from "next/image";
import Link from "next/link";
import { useAtomValue } from "jotai";
import { Loader2 } from "lucide-react";
import { app_theme } from "@/lib/atoms";
import { IMAGES, PAGES, SOCIAL_MEDIA } from "@/lib/constants";
import { useSubscribe } from "./editorial/subscribe-box";
import IdeaSubmission from "./general/idea-submission";
import type { FooterColumn, FooterLink } from "./footer-links";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const linkClass = "hover:text-foreground transition-colors";

const Item = ({ link }: { link: FooterLink }) => {
  if ("action" in link) {
    return (
      <IdeaSubmission
        trigger={<button className={`${linkClass} cursor-pointer text-left`}>{link.label}</button>}
      />
    );
  }
  const external = /^(https?:|mailto:)/.test(link.href) || link.href.endsWith(".xml");
  return external ? (
    <a href={link.href} className={linkClass}>
      {link.label}
    </a>
  ) : (
    <Link href={link.href} className={linkClass}>
      {link.label}
    </Link>
  );
};

/** One footer column: its heading and links. Built even when it has no links yet. */
const Column = ({ column }: { column: FooterColumn }) => (
  <div className="min-w-0">
    <h3 className="text-xs font-bold uppercase tracking-[0.18em] mb-4">{column.heading}</h3>
    <ul className="space-y-2.5 text-sm text-muted-foreground">
      {column.links.map((link) => (
        <li key={link.label}>
          <Item link={link} />
        </li>
      ))}
    </ul>
  </div>
);

/**
 * The footer: a column per section with its sub-sections, then the
 * service columns, then the wordmark, tagline, address and contact line.
 */
const FooterView = ({
  sections,
  services,
}: {
  sections: FooterColumn[];
  services: FooterColumn[];
}) => {
  const theme = useAtomValue(app_theme);
  const { email, setEmail, loading, subscribe } = useSubscribe();
  const logo = theme === "dark" ? IMAGES.logos.osgard_white : IMAGES.logos.osgard_gold;

  return (
    <footer className="relative overflow-hidden w-full dark:bg-black bg-white py-16 px-6 md:px-16 border-t border-border">
      {/*
        The torch, large and slanted anticlockwise, towards the left. This is
        the existing motif standing in until the designer supplies the
        footer asset.
      */}
      <Image
        src={IMAGES.torch_motif.src}
        width={IMAGES.torch_motif.width}
        height={IMAGES.torch_motif.height}
        alt=""
        aria-hidden
        className="absolute -left-40 -bottom-48 w-[36rem] md:w-[46rem] h-auto -rotate-12 opacity-[0.07] dark:opacity-[0.1] pointer-events-none select-none"
      />
      <div className="relative max-w-7xl mx-auto flex flex-col gap-12">
        <nav aria-label="Sections" className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-x-6 gap-y-10">
          {sections.map((column) => (
            <Column key={column.heading} column={column} />
          ))}
        </nav>

        <div className="border-t border-border" />

        <nav aria-label="The Torch" className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {services.map((column) => (
            <Column key={column.heading} column={column} />
          ))}
        </nav>

        <div className="border-t border-border pt-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="flex flex-col gap-3">
            <Link href={PAGES.home}>
              <Image
                src={logo.src}
                alt="The Babcock Torch"
                width={logo.width}
                height={logo.height}
                className="w-64 md:w-80 h-auto"
              />
            </Link>
            <p className="text-sm text-muted-foreground font-miller italic">
              To Illuminate is To Imagine
            </p>
            <address className="not-italic text-sm text-muted-foreground flex flex-col gap-1">
              <span>Babcock University, Ilishan-Remo, Ogun</span>
              <a href="mailto:editor@babcocktorch.com" className={linkClass}>
                editor@babcocktorch.com
              </a>
              <a href="tel:+2349164554748" className={linkClass}>
                +234 916 455 4748
              </a>
            </address>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            <div className="flex items-center gap-4">
              {SOCIAL_MEDIA.map((item) => (
                <a
                  href={item.url}
                  key={item.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="hover:opacity-70 transition"
                >
                  <item.icon size={20} />
                </a>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                subscribe();
              }}
              className="flex gap-2 w-full sm:w-80"
            >
              <Input
                type="email"
                placeholder="Enter your email"
                aria-label="Email for the newsletter"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button className="bg-gold text-white hover:bg-gold/90" disabled={loading}>
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          babcocktorch.com © {new Date().getFullYear()} The Babcock Torch
        </p>
      </div>
    </footer>
  );
};

export default FooterView;
