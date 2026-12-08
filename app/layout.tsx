import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HABITAT Logic Studio",
  description: "Interne HABITAT-Expertenansicht für umweltbezogene Empfehlungen.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="antialiased">{children}</body>
    </html>
  );
}
