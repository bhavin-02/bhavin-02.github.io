import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { projectsData, type Project } from "../data/projectsData";
import { Reveal, Section } from "./common/primitives";

const filters = ["All", "Web", "Mobile"] as const;
type Filter = (typeof filters)[number];

function matches(project: Project, filter: Filter): boolean {
  if (filter === "All") return true;
  if (filter === "Web")
    return project.platform === "Web" || project.platform === "Web & Mobile";
  if (filter === "Mobile")
    return project.platform === "Mobile" || project.platform === "Web & Mobile";
  return false;
}

export function Projects({
  onProjectClick,
}: {
  onProjectClick: (id: string) => void;
}) {
  const [filter, setFilter] = useState<Filter>("All");

  const counts = useMemo(
    () =>
      filters.reduce(
        (acc, f) => {
          acc[f] = projectsData.filter((p) => matches(p, f)).length;
          return acc;
        },
        {} as Record<Filter, number>,
      ),
    [],
  );

  const visible = useMemo(
    () => projectsData.filter((p) => matches(p, filter)),
    [filter],
  );

  return (
    <Section id="work" index="03" label="Selected work">
      <Reveal>
        <h2 className="display text-4xl sm:text-5xl lg:text-6xl">
          Things I've shipped<span className="text-accent">.</span>
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
          A selection of sixteen projects across healthcare, fintech,
          e-commerce, real estate, events and social. Open any row for the case
          study.
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-2 border-b border-line pb-4">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`label link-line ${
                filter === f ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {f}
              <span className="ml-1.5 text-accent">{counts[f]}</span>
            </button>
          ))}
          <span className="label ml-auto hidden sm:block">
            Select a row for the case study
          </span>
        </div>
      </Reveal>

      <motion.ul layout>
        <AnimatePresence initial={false}>
          {visible.map((project) => {
            const number = projectsData.findIndex(
              (p) => p.id === project.id,
            );
            return (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                <button
                  onClick={() => onProjectClick(project.id)}
                  className="group grid w-full grid-cols-[2.25rem_1fr_auto] items-start gap-4 border-b border-line py-5 text-left transition-colors duration-300 hover:bg-ink hover:text-paper sm:grid-cols-[3rem_1fr_13rem_1.5rem] sm:items-center sm:px-3"
                >
                  <span className="label pt-1 transition-colors group-hover:text-paper/45 sm:pt-0">
                    {String(number + 1).padStart(2, "0")}
                  </span>

                  <span className="block">
                    <span className="block font-display text-xl font-semibold leading-tight tracking-tight sm:text-2xl">
                      {project.shortTitle}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-muted transition-colors group-hover:text-paper/60">
                      {project.tagline}
                    </span>
                  </span>

                  <span className="hidden sm:block">
                    <span className="label block transition-colors group-hover:text-paper/45">
                      {project.platform}
                    </span>
                    <span className="label mt-1.5 block transition-colors group-hover:text-paper/45">
                      {project.period}
                    </span>
                  </span>

                  <ArrowUpRight className="mt-1 h-5 w-5 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:mt-0" />
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </Section>
  );
}
