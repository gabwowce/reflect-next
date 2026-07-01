import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-mystical flex flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-6xl text-tarot-gold/60 mb-4">404</p>
      <h1 className="font-display text-2xl text-foreground mb-3">Page not found</h1>
      <p className="font-body text-muted-foreground text-sm mb-8 max-w-xs">
        This page doesn&apos;t exist. The cards may have led you astray.
      </p>
      <Link
        href="/"
        className="font-body text-sm text-foreground underline underline-offset-4 hover:text-muted-foreground transition-colors"
      >
        Return home
      </Link>
    </div>
  );
}
