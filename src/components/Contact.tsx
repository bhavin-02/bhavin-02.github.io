import { ArrowUpRight } from "lucide-react";
import { URLS } from "../constants/constants";
import { profile } from "../data/portfolio";
import { Reveal, Section } from "./common/primitives";

const channels = [
  {
    label: "Email",
    value: URLS.EMAIL,
    href: `mailto:${URLS.EMAIL}`,
  },
  {
    label: "Phone",
    value: URLS.PHONE_NUMBER,
    href: `tel:${URLS.PHONE_NUMBER.replaceAll(" ", "")}`,
  },
  {
    label: "LinkedIn",
    value: "bhavin-gunjariya",
    href: URLS.LINKED_IN,
  },
  {
    label: "GitHub",
    value: "bhavin-02",
    href: URLS.GITHUB,
  },
];

export function Contact() {
  return (
    <Section id="contact" index="05" label="Contact">
      <Reveal>
        <p className="label text-accent">Open for work</p>
        <h2 className="display mt-5 text-[clamp(2.75rem,7vw,5.5rem)]">
          Let's talk about
          <br />
          the work<span className="text-accent">.</span>
        </h2>
      </Reveal>

      <Reveal delay={0.08}>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-soft">
          I'm open to full-time roles and focused freelance projects. Send a
          note with what you're building, the timeline, and where the build is
          giving you trouble.
        </p>
      </Reveal>

      <Reveal delay={0.14}>
        <a
          href={`mailto:${URLS.EMAIL}`}
          className="group mt-10 inline-flex items-baseline gap-3 border-b border-line-strong pb-2 transition-colors hover:text-accent"
        >
          <span className="font-display text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
            {URLS.EMAIL}
          </span>
          <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </Reveal>

      <div className="mt-12 grid gap-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {channels.map((channel) => (
          <Reveal key={channel.label} delay={0.04}>
            <a
              href={channel.href}
              target={channel.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group block"
            >
              <span className="label block">{channel.label}</span>
              <span className="link-line mt-2 inline-block text-sm text-ink-soft group-hover:text-ink">
                {channel.value}
              </span>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <span className="label flex items-center gap-2 text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Available for new opportunities
          </span>
          <span className="label">{profile.location}</span>
        </div>
      </Reveal>
    </Section>
  );
}
