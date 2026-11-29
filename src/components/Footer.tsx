import { useLenis } from "lenis/react";
import { URLS } from "../constants/constants";
import { profile } from "../data/portfolio";

const links = [
  { label: "LinkedIn", href: URLS.LINKED_IN },
  { label: "GitHub", href: URLS.GITHUB },
  { label: "Email", href: `mailto:${URLS.EMAIL}` },
  { label: "Resume", href: URLS.GOOGLE_DOCS_RESUME, target: "_blank" },
];

export function Footer() {
  const lenis = useLenis();

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-line">
      <div className="container-x py-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="font-display text-sm font-semibold">
              {profile.name}
            </div>
            <div className="label mt-2">{profile.role}</div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="label link-line text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button onClick={toTop} className="label link-line text-ink sm:text-right">
            Back to top ↑
          </button>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="label">
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="label">Set in Cabinet Grotesk & JetBrains Mono</span>
          <span className="label">Ahmedabad, IN</span>
        </div>
      </div>
    </footer>
  );
}
