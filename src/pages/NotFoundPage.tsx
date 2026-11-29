import { useNavigate } from "react-router-dom";
import { PageTransition } from "../components/common/primitives";

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className="paper-grain flex min-h-screen flex-col bg-paper">
        <div className="border-b border-line">
          <div className="container-x flex h-16 items-center justify-between gap-4">
            <button
              onClick={() => navigate("/")}
              className="font-display text-[15px] font-semibold tracking-tight"
            >
              Bhavin Gunjariya
            </button>
            <span className="label">Error 404</span>
          </div>
        </div>

        <main className="container-x flex flex-1 flex-col justify-center py-24">
          <div className="label text-accent">Error 404</div>
          <h1 className="display mt-4 text-[clamp(4rem,18vw,13rem)]">
            Lost<span className="text-accent">.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-soft">
            The page you're looking for doesn't exist or has moved. The work is
            still one click away.
          </p>
          <div className="mt-8 flex flex-wrap gap-6">
            <button
              onClick={() => navigate("/")}
              className="label link-line text-ink"
            >
              Back home →
            </button>
            <button
              onClick={() => navigate(-1)}
              className="label link-line text-muted"
            >
              Previous page
            </button>
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
