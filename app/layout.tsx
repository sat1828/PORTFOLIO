import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://satyajit-parida.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Satyajit Parida — AI/ML Engineer & Researcher",
  description:
    "Final-year CSE student. IEEE-published researcher. Agentic RAG · Real-time MLOps · Edge CV.",
  keywords: [
    "Satyajit Parida",
    "AI Engineer",
    "ML Engineer",
    "MLOps",
    "RAG",
    "LangGraph",
    "Computer Vision",
    "IEEE",
    "Bhubaneswar",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Satyajit Parida — AI/ML Engineer & Researcher",
    description:
      "Final-year CSE student. IEEE-published researcher. Agentic RAG · Real-time MLOps · Edge CV.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Satyajit Parida — AI/ML Engineer & Researcher",
    description:
      "Final-year CSE student. IEEE-published researcher. Agentic RAG · Real-time MLOps · Edge CV.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Satyajit Parida",
  jobTitle: "AI/ML Engineer & Researcher",
  url: SITE_URL,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Centurion University" },
  address: { "@type": "PostalAddress", addressLocality: "Bhubaneswar", addressCountry: "IN" },
  email: "satyajitparida294@gmail.com",
  sameAs: [
    "https://www.linkedin.com/in/satyajit-parida-48a34230a",
    "https://github.com/sat1828",
    "https://leetcode.com/u/Satyajit1828/",
    "https://www.kaggle.com/satyajit1828",
  ],
};

// Runs before hydration so the theme is correct on first paint — no flash of wrong theme.
const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored ? stored : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
