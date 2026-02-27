import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata = {
  title: {
    default: "Casey W. — Operations Systems Designer",
    template: "%s | Casey W.",
  },
  description:
    "Operations break in patterns. I name the pattern, then redesign the surface it runs on. Fixed-scope Ops OS Installs for founder-led companies.",
  keywords: [
    "operations consulting",
    "SOP development",
    "process improvement",
    "operations systems",
    "founder operations",
    "fractional COO",
    "workflow optimization",
    "decision rights",
    "operational terrain",
  ],
  authors: [{ name: "Casey W." }],
  openGraph: {
    title: "Casey W. — Operations Systems Designer",
    description:
      "Operations break in patterns. I name the pattern, then redesign the surface it runs on.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Casey W. — Operations Systems Designer",
    description:
      "Operations break in patterns. I name the pattern, then redesign the surface it runs on.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main>{children}</main>
        <footer className="border-t py-8 text-center text-sm"
          style={{ borderColor: "rgba(148,163,184,0.2)", color: "#94A3B8" }}>
          <p>&copy; {new Date().getFullYear()} Casey W. All rights reserved.</p>
          <p className="mt-1 text-xs">
            Ops OS method, branded vocabulary, and frameworks are proprietary.
          </p>
        </footer>
      </body>
    </html>
  );
}
