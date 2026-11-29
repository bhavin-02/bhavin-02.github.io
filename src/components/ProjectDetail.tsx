import { useLenis } from "lenis/react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { URLS } from "../constants/constants";
import { projectsData, type Project } from "../data/projectsData";

export function ProjectDetail({
  project,
  onBack,
}: {
  project: Project;
  onBack: () => void;
}) {
  const navigate = useNavigate();
  const lenis = useLenis();

  const index = projectsData.findIndex((p) => p.id === project.id);
  const prev =
    projectsData[(index - 1 + projectsData.length) % projectsData.length];
  const next = projectsData[(index + 1) % projectsData.length];

  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [project.id, lenis]);

  return (
    <div className="paper-grain min-h-screen bg-paper">
      <div className="border-b border-line">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="label link-line text-ink"
            aria-label="Back to all work"
          >
            ← All work
          </button>
          <button
            onClick={() => navigate("/")}
            className="font-display text-[15px] font-semibold tracking-tight"
          >
            Bhavin Gunjariya
          </button>
          <a
            href={`mailto:${URLS.EMAIL}`}
            className="label link-line text-ink"
          >
            Get in touch
          </a>
        </div>
      </div>

      <main className="container-x py-14 md:py-20">
        <div className="label">
          Case study — {String(index + 1).padStart(2, "0")} /{" "}
          {String(projectsData.length).padStart(2, "0")}
        </div>

        <h1 className="display mt-5 max-w-4xl text-4xl sm:text-6xl lg:text-7xl">
          {project.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
          {project.tagline}
        </p>

        <dl className="mt-10 grid grid-cols-2 gap-y-6 border-y border-line py-6 sm:grid-cols-4">
          <div>
            <dt className="label">Company</dt>
            <dd className="mt-2 text-sm">{project.company}</dd>
          </div>
          <div>
            <dt className="label">Timeline</dt>
            <dd className="mt-2 text-sm">{project.period}</dd>
          </div>
          <div>
            <dt className="label">Platform</dt>
            <dd className="mt-2 text-sm">{project.platform}</dd>
          </div>
          <div>
            <dt className="label">Domain</dt>
            <dd className="mt-2 text-sm">{project.domain}</dd>
          </div>
        </dl>

        {project.metrics && (
          <div className="mt-10 grid grid-cols-3 gap-px border border-line bg-line">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="bg-paper px-4 py-6 sm:px-6">
                <div className="display text-2xl sm:text-4xl">
                  {metric.value}
                </div>
                <div className="label mt-2">{metric.label}</div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <aside className="order-2 md:order-1 md:col-span-3">
            <div className="md:sticky md:top-24">
              <div className="border-t border-line pt-4">
                <div className="label">Stack</div>
                <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
                  {project.techStack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 border-t border-line pt-4">
                <div className="label">Category</div>
                <p className="mt-2 text-sm text-ink-soft">
                  {project.category}
                </p>
              </div>
            </div>
          </aside>

          <div className="order-1 md:order-2 md:col-span-9">
            <h2 className="display text-2xl sm:text-3xl">Overview</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
              {project.overview}
            </p>

            <h2 className="display mt-12 text-2xl sm:text-3xl">
              What I built
            </h2>
            <ol className="mt-5 border-t border-line">
              {project.highlights.map((highlight, i) => (
                <li
                  key={i}
                  className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-4"
                >
                  <span className="label pt-1 text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-relaxed text-ink-soft">
                    {highlight}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-16 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
          <button
            onClick={() => navigate(`/project/${prev.id}`)}
            className="group text-left"
          >
            <span className="label block">Previous</span>
            <span className="mt-2 flex items-baseline gap-2 font-display text-xl font-semibold tracking-tight group-hover:text-accent">
              ← {prev.shortTitle}
            </span>
          </button>
          <button
            onClick={() => navigate(`/project/${next.id}`)}
            className="group text-left sm:text-right"
          >
            <span className="label block">Next</span>
            <span className="mt-2 flex items-baseline gap-2 font-display text-xl font-semibold tracking-tight group-hover:text-accent sm:justify-end">
              {next.shortTitle} →
            </span>
          </button>
        </div>

        <div className="mt-16 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-10">
          <p className="display max-w-md text-3xl sm:text-4xl">
            Have a similar problem?
          </p>
          <a
            href={`mailto:${URLS.EMAIL}`}
            className="label link-line text-ink"
          >
            Email me →
          </a>
        </div>
      </main>
    </div>
  );
}
