"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { collections } from "../lib/collections";
import { request } from "../lib/admin-api";

type Theme = "dark" | "light";
const THEME_CHANGE_EVENT = "portfolio-theme-change";

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function subscribeToTheme(onChange: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(THEME_CHANGE_EVENT, onChange);
}

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  // The theme is set on <html> by the bootstrap script in layout.tsx before React loads.
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, (): Theme => "dark");

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try {
      window.localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // The selected theme still applies for this page session.
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  useEffect(() => {
    if (pathname === "/login") return;

    request<{ authenticated: boolean }>("/api/admin/session")
      .then(() => setReady(true))
      .catch(() => {
        router.replace("/login");
      });
    const handleExpiredSession = () => router.replace("/login");
    window.addEventListener("admin-session-expired", handleExpiredSession);
    return () => window.removeEventListener("admin-session-expired", handleExpiredSession);
  }, [pathname, router]);

  if (pathname === "/login") return <>{children}</>;
  if (!ready) return <main className="loading-screen">Checking admin access…</main>;

  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <Link href="/" className="brand"><span className="brand-mark">K</span><span>Portfolio <small>CONTENT STUDIO</small></span></Link>
        <p className="nav-label">WORKSPACE</p>
        <nav className="side-nav">
          <Link className={`nav-link ${pathname === "/" ? "active" : ""}`} href="/">⌂ <span>Overview</span></Link>
          <Link className={`nav-link ${pathname.startsWith("/messages") ? "active" : ""}`} href="/messages">
            <span className="nav-icon">✉</span><span>Messages</span>
          </Link>
          {collections.map((collection) => (
            <Link className={`nav-link ${pathname.startsWith(`/${collection.slug}`) ? "active" : ""}`} href={`/${collection.slug}`} key={collection.slug}>
              <span className="nav-icon">{collection.icon}</span><span>{collection.label}</span>
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <a className="nav-link" href={process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"} target="_blank" rel="noreferrer">↗ <span>View portfolio</span></a>
          <button className="nav-link logout" onClick={() => {
            setReady(false);
            void request("/api/admin/logout", { method: "POST" })
              .then(() => router.replace("/login"))
              .catch((error: unknown) => {
                console.error("Could not contact the API to end the admin session.", error);
                router.replace("/login");
              });
          }}>⇥ <span>Sign out</span></button>
        </div>
      </aside>
      <div className="main-column">
        <header className="topbar">
          <span>Content management</span>
          <div className="topbar-actions">
            <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
              <span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
              <span>{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
            <span className="status"><i /> API connected</span>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
