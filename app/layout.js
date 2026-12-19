import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "CloudWise | Cloud Cost Advisor",
  description: "Compare cloud service models, costs, and scaling strategies.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-white">
        <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
          <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">

            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">☁️</span>
              <span className="text-xl font-bold tracking-tight">
                Cloud<span className="text-blue-400">Wise</span>
              </span>
            </Link>

            <div className="flex flex-wrap items-center gap-2 sm:gap-6 text-sm font-medium">
              <Link
                href="/"
                className="rounded-lg px-3 py-2 text-slate-300 transition hover:bg-slate-800 hover:text-white"
              >
                Dashboard
              </Link>

              <Link
                href="/compare"
                className="rounded-lg px-3 py-2 text-slate-300 transition hover:bg-slate-800 hover:text-white"
              >
                Compare Scenarios
              </Link>

              <Link
                href="/how-we-decide"
                className="rounded-lg px-3 py-2 text-slate-300 transition hover:bg-slate-800 hover:text-white"
              >
                How We Decide
              </Link>
            </div>

          </nav>
        </header>

        <main>{children}</main>

        <footer className="mt-16 border-t border-slate-800 px-6 py-6 text-center text-sm text-slate-500">
          © 2026 CloudWise. Intelligent Cloud Advisory Platform.
        </footer>
      </body>
    </html>
  );
}