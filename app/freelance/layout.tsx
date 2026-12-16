import type { Metadata } from "next";
import { PERSON } from "@/lib/portfolio";
import { FREELANCE_URL } from "@/lib/freelance";

/*
 * Layout for freelance.adsofstupid.com (see middleware.ts), the page Tharun
 * sends to clients. Locally: http://freelance.localhost:3000
 * Two unused alternative designs are kept in _drafts (not routed, never public).
 */
const title = `${PERSON.name}: freelance marketer for small businesses, Pune`;
const description =
  "Facebook and Instagram ads that get small businesses enquiries on WhatsApp. See what one enquiry cost real clients, from ₹2.34 to ₹43, and message Tharun about yours.";
const image = { url: "/freelance/og.jpg", width: 1200, height: 630, alt: `${PERSON.name}, freelance marketer in Pune` };

export const metadata: Metadata = {
  metadataBase: new URL(FREELANCE_URL),
  // absolute: skip the agency site's "%s | Ads of Stupid" template.
  title: { absolute: title },
  description,
  keywords: ["freelance digital marketer Pune", "freelance Meta ads expert", "WhatsApp lead generation", "Facebook ads freelancer"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: FREELANCE_URL, siteName: PERSON.name, type: "website", locale: "en_IN", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image.url] }
};

export default function FreelanceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
