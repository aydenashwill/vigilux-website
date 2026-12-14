// components/Layout.jsx
import Link from "next/link";
import { useRouter } from "next/router";

function NavLink({ href, children, match = [] }) {
  const router = useRouter();
  const active =
    router.pathname === href || match.some((m) => router.pathname.startsWith(m));

  return (
    <Link
      href={href}
      className={[
        "uppercase tracking-[0.18em] transition shrink-0",
        "text-sm md:text-base",
        active ? "text-white" : "text-white/70 hover:text-white",
      ].join(" ")}
    >
      {children}
    </Link>
  );
}

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* NAV */}
      <header className="sticky top-0 z-50 bg-black/85 backdrop-blur border-b border-white/10">
        <div className="vx-container">
          <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-6 gap-y-2 py-3 lg:py-0 lg:h-20">
            {/* LEFT: logo + tagline */}
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <img
                src="/images/vigilux-shield.png"
                alt=""
                width="740"
                height="635"
                className="h-10 md:h-12 w-auto"
              />
              <span className="vx-chrome font-heading font-extrabold text-xl md:text-2xl tracking-[0.28em]">
                VIGILUX
              </span>
            </Link>

            {/* RIGHT: links + CTA */}
            <nav className="flex items-center gap-5 md:gap-7 w-full lg:w-auto overflow-x-auto whitespace-nowrap pb-1 lg:pb-0">
              <NavLink href="/phoenix">Phoenix</NavLink>
              <NavLink href="/shop" match={["/shop", "/sidecar-kit"]}>EDC</NavLink>
              <NavLink href="/about">About</NavLink>
              <NavLink href="/contact">Contact</NavLink>

              <Link
                href="/shop"
                className="vx-btn vx-btn-primary text-sm md:text-base px-4 md:px-5 py-2 md:py-2.5 whitespace-nowrap shrink-0 ml-auto lg:ml-0"
              >
                Shop
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <div className="flex-1">{children}</div>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-black">
        <div className="vx-container py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/images/vigilux-shield.png"
                  alt=""
                  width="740"
                  height="635"
                  className="h-12 w-auto"
                />
                <span className="vx-chrome font-heading font-extrabold text-xl tracking-[0.28em]">
                  VIGILUX
                </span>
              </div>

              <p className="mt-4 vx-muted max-w-xl lg:max-w-2xl [text-wrap:pretty]">
                Technology development and EDC gear, designed, built, and
                tested in house.
              </p>
            </div>

            <div>
              <div className="text-sm uppercase tracking-[0.18em] text-white/80">
                Navigation
              </div>
              <div className="mt-4 flex flex-col gap-3 text-white/70">
                <Link href="/phoenix" className="hover:text-white">
                  Phoenix Overwatch
                </Link>
                <Link href="/brief" className="hover:text-white">
                  Capability Brief
                </Link>
                <Link href="/sidecar-kit" className="hover:text-white">
                  Sidecar Kit
                </Link>
                <Link href="/shop" className="hover:text-white">
                  Shop
                </Link>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </div>
            </div>

            <div>
              <div className="text-sm uppercase tracking-[0.18em] text-white/80">
                Contact
              </div>
              <p className="mt-4 text-white/70">
                Email:{" "}
                <a
                  className="text-brand hover:underline"
                  href="mailto:aydenashwill@vigilux.co"
                >
                  aydenashwill@vigilux.co
                </a>
              </p>
              <p className="mt-2 text-white/70">
                Orders &amp; Demos:{" "}
                <Link className="text-brand hover:underline" href="/contact">
                  Get in touch
                </Link>
              </p>
            </div>
          </div>

          <hr className="vx-hr mt-10 mb-6" />

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-white/55">
            <div>
              © {new Date().getFullYear()} Vigilux. All rights reserved.{" "}
              <Link href="/privacy" className="underline hover:text-white">
                Privacy Policy
              </Link>{" "}
              <Link href="/terms" className="underline hover:text-white">
                Terms of Sale
              </Link>
            </div>
            <div>
              Developmental information only. Specifications subject to change.
              Unclassified marketing content.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
