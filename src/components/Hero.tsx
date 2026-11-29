import { useLenis } from "lenis/react";
import { ArrowDownRight } from "lucide-react";
import { URLS } from "../constants/constants";
import { stats } from "../data/portfolio";
import { AnimatedCounter, Reveal } from "./common/primitives";

export function Hero() {
  const lenis = useLenis();

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -64 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="hero" className="relative">
      <div className="container-x">
        <div className="flex items-center justify-between gap-4 border-b border-line py-4">
          <span className="label">Portfolio — 2026</span>
          <span className="label hidden sm:block">Ahmedabad, India</span>
          <span className="label sm:hidden">Ahmedabad, IN</span>
        </div>

        <div className="pt-12 md:pt-16">
          <Reveal>
            <h1 className="display text-[clamp(3.6rem,12vw,10rem)]">
              <span className="block">Bhavin</span>
              <span className="block">
                Gunjariya<span className="text-accent">.</span>
              </span>
            </h1>
          </Reveal>

          <div className="mt-10 grid gap-10 border-t border-line pt-8 md:mt-14 xl:grid-cols-12">
            <Reveal delay={0.08} className="xl:col-span-7">
              <p className="max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">
                Full-stack developer working in the MERN stack and React
                Native. I take products from the first brief to the release
                build, and stay close to the details that make them feel
                finished.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                <button
                  onClick={() => go("work")}
                  className="label link-line inline-flex items-center gap-1.5 text-ink"
                >
                  Selected work
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href={URLS.GOOGLE_DOCS_RESUME}
                  target="_blank"
                  rel="noreferrer"
                  className="label link-line text-ink"
                >
                  View Resume
                </a>
                <a
                  href={URLS.LINKED_IN}
                  target="_blank"
                  rel="noreferrer"
                  className="label link-line text-ink"
                >
                  LinkedIn
                </a>
                <a
                  href={URLS.GITHUB}
                  target="_blank"
                  rel="noreferrer"
                  className="label link-line text-ink"
                >
                  GitHub
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.16} className="xl:col-span-5">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 xl:pl-8">
                <div>
                  <dt className="label">Currently</dt>
                  <dd className="mt-2 text-sm leading-relaxed">
                    Team lead at Mighty Ventures
                  </dd>
                </div>
                <div>
                  <dt className="label">Focus</dt>
                  <dd className="mt-2 text-sm leading-relaxed">
                    MERN stack, React Native
                  </dd>
                </div>
                <div>
                  <dt className="label">Based in</dt>
                  <dd className="mt-2 text-sm leading-relaxed">
                    Ahmedabad, Gujarat
                  </dd>
                </div>
                <div>
                  <dt className="label">Status</dt>
                  <dd className="mt-2 flex items-center gap-2 text-sm leading-relaxed">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    Open to new work
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 grid grid-cols-2 gap-px border-y border-line bg-line sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-paper py-7 sm:px-5">
                <div className="display text-4xl md:text-5xl">
                  <AnimatedCounter value={Number(s.value)} />
                  <span className="text-accent">{s.suffix}</span>
                </div>
                <div className="label mt-3">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="flex items-center justify-between gap-4 py-5">
          <span className="label">
            MongoDB · Express · React · Node.js · React Native
          </span>
          <button
            onClick={() => go("about")}
            className="label link-line hidden items-center gap-1.5 text-ink sm:inline-flex"
          >
            Scroll
            <ArrowDownRight className="h-3.5 w-3.5 rotate-45" />
          </button>
        </div>
      </div>
    </section>
  );
}
