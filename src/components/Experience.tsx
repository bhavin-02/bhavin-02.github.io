import { experience } from "../data/portfolio";
import { URLS } from "../constants/constants";
import { Reveal, Section } from "./common/primitives";

export function Experience() {
  return (
    <Section id="experience" index="02" label="Experience">
      <Reveal>
        <h2 className="display text-4xl sm:text-5xl lg:text-6xl">
          Where I've worked<span className="text-accent">.</span>
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
          Two companies so far, with the same throughline: ship the product,
          then make it hold up under real use.
        </p>
      </Reveal>

      <div className="mt-10">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.06}>
            <article className="grid gap-5 border-t border-line py-8 md:grid-cols-12">
              <div className="md:col-span-3">
                <div className="label">{job.period}</div>
              </div>

              <div className="md:col-span-9">
                <h3 className="display text-2xl sm:text-3xl">
                  {job.company}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-accent">
                  {job.role}
                </p>

                <ul className="mt-5 max-w-2xl space-y-2.5">
                  {job.points.map((point, j) => (
                    <li
                      key={j}
                      className="flex gap-3 text-sm leading-relaxed text-ink-soft"
                    >
                      <span className="mt-[0.6rem] h-px w-4 shrink-0 bg-line-strong" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <p className="meta mt-5 max-w-2xl">
                  {job.tags.join(" · ")}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
        <div className="border-t border-line" />
      </div>

      <Reveal>
        <a
          href={URLS.GOOGLE_DOCS_RESUME}
          target="_blank"
          rel="noreferrer"
          className="label link-line mt-8 inline-flex text-ink"
        >
          Google Docs ↗
        </a>
      </Reveal>
    </Section>
  );
}
