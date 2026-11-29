import { skillGroups } from "../data/portfolio";
import { Reveal, Section } from "./common/primitives";

export function Skills() {
  return (
    <Section id="skills" index="04" label="Skills">
      <Reveal>
        <h2 className="display text-4xl sm:text-5xl lg:text-6xl">
          The toolkit<span className="text-accent">.</span>
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
          The stack I reach for most days, plus the tooling around it.
        </p>
      </Reveal>

      <div className="mt-10 border-t border-line">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.04}>
            <div className="grid gap-3 border-b border-line py-6 sm:grid-cols-12 sm:gap-6">
              <div className="flex items-baseline gap-3 sm:col-span-3">
                <span className="label text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-sm font-semibold">{group.title}</h3>
              </div>

              <p className="text-sm leading-7 text-ink-soft sm:col-span-9">
                {group.skills.map((skill, j) => (
                  <span key={skill}>
                    {skill}
                    {j < group.skills.length - 1 && (
                      <span className="mx-2 text-line-strong">/</span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
