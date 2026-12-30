import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AugustPolicy from "./2026-08-01/AugustPolicy";
import PrivacyDocument, { privacyLink } from "./PrivacyDocument";
import { proposedDate } from "./proposed-date";

export const metadata = {
  title: "Privacy Policy",
  description: "BarrelBook Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <PrivacyDocument
      title="Privacy Policy for BarrelBook"
      details={
        <>
          <p>Last Updated: August 1, 2026</p>
          <p className="mt-2 text-sm">
            Prior version: <Link href="/privacy/2025-09-17" className={privacyLink}>September 17, 2025</Link>
          </p>
          <aside aria-labelledby="advance-notice" className="mt-6 rounded-xl border border-[#78441f] bg-[#21170f] p-5 sm:p-6 print:hidden">
            <h2 id="advance-notice" className="text-xl font-semibold text-[#ffbd87]">Upcoming privacy changes</h2>
            <p className="mt-2 leading-relaxed text-gray-100">
              We’re adding Anthropic alongside OpenAI to support our existing AI features.
              We’re also clarifying how our AI providers handle, retain and process information,
              with links to their current privacy and data retention policies.
            </p>
            <p className="mt-2 leading-relaxed text-gray-100">
              In the updated app, you’ll choose whether to use AI features. Separately, you can
              choose emails and push notifications tailored to your collection and app activity.
            </p>
            <p className="mt-2 leading-relaxed">
              We’re aiming for {proposedDate}. The August 1 policy below remains in effect.
              No action is needed today.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/privacy/upcoming" className="inline-flex items-center gap-2 rounded-md bg-[#ffac68] px-4 py-2.5 font-semibold text-[#261308] hover:bg-[#ffc18e]">
                Review upcoming policy <ArrowRight size={17} aria-hidden />
              </Link>
              <Link href="/ai-providers" className={privacyLink}>AI Providers</Link>
            </div>
          </aside>
        </>
      }
    >
      <AugustPolicy />
    </PrivacyDocument>
  );
}
