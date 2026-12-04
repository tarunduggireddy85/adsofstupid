import type { Metadata } from "next";
import Link from "next/link";
import { readGameLegal } from "@/lib/gameLegal";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Ultimate Imposter terms of use",
  description: "Terms of use for the Ultimate Imposter party game by Ads of Stupid.",
  alternates: { canonical: "/ultimate-imposter/terms" }
};

export default function Page() {
  const { body } = readGameLegal("ultimate-imposter", "terms");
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
