import type { Metadata } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/manrope";
import "./globals.css";
import { profile } from "@/data/profile";

const title = `${profile.name} | Business Computing Student`;
const description = "Portfolio of Takwa Saidi, Business Computing student at ESSECT Tunisia, interested in business analysis, data, information systems, digital transformation and finance.";

export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="antialiased">{children}</body></html>;
}
