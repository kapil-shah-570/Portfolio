import type { Metadata } from "next";
import { InlineScript } from "@/components/InlineScript";
import "./globals.css";
import { AdminFrame } from "../components/AdminFrame";

const themeBootstrap = `(() => {
  try {
    const saved = window.localStorage.getItem("portfolio-theme");
    document.documentElement.dataset.theme = saved === "light" || saved === "dark"
      ? saved
      : window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  } catch {
    document.documentElement.dataset.theme = "dark";
  }
})();`;

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { default: "Portfolio Admin", template: "%s | Portfolio Admin" },
  description: "Manage portfolio content, projects, skills, education, experience, and certificates.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <InlineScript html={themeBootstrap} />
      </head>
      <body>
        <AdminFrame>{children}</AdminFrame>
              </body>
    </html>
  );
}
