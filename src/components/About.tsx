import { highlights } from "../data/portfolio";
import { Reveal, Section } from "./common/primitives";

export function About() {
  return (
    <Section id="about" index="01" label="About">
      <Reveal>
        <h2 className="display max-w-2xl text-4xl sm:text-5xl lg:text-6xl">
          Engineer first,
          <br />
          product thinker<span className="text-accent">.</span>
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-10 xl:grid-cols-12">
        <Reveal delay={0.08} className="xl:col-span-7">
          <div className="space-y-5 text-base leading-relaxed text-ink-soft">
            <p>
              I've spent the last four years building production software
              across healthcare, fintech, marketplaces and social. Most of that
              time I've been the technical lead: writing the code, but also
              scoping the work, talking to clients, setting the design system
              and staying with a release until it's live.
            </p>
            <p>
              I like the unglamorous parts. Clear component boundaries.
              Predictable state. Forms that don't lose the user's work. A
              codebase that still makes sense a year later. The visible result
              is a product that feels obvious to use, which is usually the
              hardest thing to get right.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.16} className="xl:col-span-5">
          <dl className="space-y-5 border-t border-line pt-5 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
            <div>
              <dt className="label">Based in</dt>
              <dd className="mt-2 text-sm leading-relaxed">
                Ahmedabad, Gujarat, India
              </dd>
            </div>
            <div>
              <dt className="label">Experience</dt>
              <dd className="mt-2 text-sm leading-relaxed">
                4+ years · 15+ production applications
              </dd>
            </div>
            <div>
              <dt className="label">Domains</dt>
              <dd className="mt-2 text-sm leading-relaxed">
                Healthcare, fintech, e-commerce, real estate, events, social
              </dd>
            </div>
            <div>
              <dt className="label">Working with</dt>
              <dd className="mt-2 text-sm leading-relaxed">
                MERN stack, TypeScript, React Native
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-x-10 gap-y-9 sm:grid-cols-2">
        {highlights.map((h, i) => (
          <Reveal key={h.title} delay={i * 0.05}>
            <div className="border-t border-line pt-5">
              <div className="label text-accent">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-3 text-lg font-semibold">{h.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                {h.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
