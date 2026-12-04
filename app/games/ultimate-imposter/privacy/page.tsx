import type { Metadata } from "next";
import Link from "next/link";
import { readGameLegal } from "@/lib/gameLegal";

// Public privacy-policy URL for Google Play and AdMob:
// https://games.adsofstupid.com/ultimate-imposter/privacy
export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Ultimate Imposter privacy policy",
  description: "How the Ultimate Imposter party game handles your information: no accounts, data stays on your phone, ads by Google AdMob.",
  alternates: { canonical: "/ultimate-imposter/privacy" }
};

export default function Page() {
  const { body } = readGameLegal("ultimate-imposter", "privacy");
  return (
    <main className="gx-wrap">
      <article className="gx-legal">
        <p className="gx-crumb">
          <Link href="/ultimate-imposter">← Ultimate Imposter</Link>
        </p>
        <div dangerouslySetInnerHTML={{ __html: body }} />
      </article>
    </main>
  );
}
