import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PrivacyHeader, privacyLink } from "../privacy/PrivacyDocument";

export const metadata = {
  title: "AI Providers",
  description: "See which AI providers BarrelBook uses and read their commercial data policies.",
};

const providers = [
  {
    name: "OpenAI",
    status: "Current provider",
    links: [
      ["Enterprise privacy", "https://openai.com/enterprise-privacy/"],
      ["API data controls and retention", "https://developers.openai.com/api/docs/guides/your-data"],
    ],
  },
  {
    name: "Anthropic",
    status: "Planned provider",
    links: [
      ["Commercial data use and model training", "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training"],
      ["Data retention", "https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data"],
      ["Processing locations", "https://privacy.claude.com/en/articles/7996890-where-are-your-servers-located-do-you-host-your-models-on-eu-servers"],
    ],
  },
] as const;

export default function AIProvidersPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white print:bg-white print:text-black">
      <PrivacyHeader />
      <div className="mx-auto max-w-3xl px-5 pt-24 pb-16 leading-relaxed sm:px-8 print:pt-0 print:[&_a]:text-black print:[&_p]:text-black">
        <Link className={privacyLink} href="/privacy">← Current Privacy Policy</Link>
        <h1 className="mt-6 mb-4 text-4xl font-semibold tracking-tight md:text-5xl">BarrelBook AI Providers</h1>
        <p className="text-lg text-gray-200">
          BarrelBook uses commercial AI services. One or more providers may process a request.
          We’ll keep this list current as our providers change.
        </p>
        <p className="mt-3 text-gray-300">
          Read each provider’s policies for details about how it handles and retains data.
        </p>
        {providers.map(({ name, status, links }) => (
          <section key={name} className="mt-7 border-t border-[#383838] pt-6">
            <div className="mb-3 flex flex-wrap items-baseline gap-x-4">
              <h2 className="text-2xl font-semibold">{name}</h2>
              <p className="text-sm text-gray-300">{status}</p>
            </div>
            <ul>
              {links.map(([label, url]) => (
                <li key={url}>
                  <a href={url} className={`inline-flex items-center gap-2 py-2 ${privacyLink}`}>
                    {label} <ArrowUpRight size={16} aria-hidden className="shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section className="mt-7 border-t border-[#383838] pt-6">
          <h2 className="mb-3 text-2xl font-semibold">Your information and choices</h2>
          <p className="text-gray-200">
            The <Link href="/privacy/upcoming" className={privacyLink}>upcoming Privacy Policy</Link> explains
            what we plan to share for scans, bottle research, Ask B.B. and Flights. In the updated app,
            we’ll ask for your permission first. If you choose <strong>Not Now</strong>, we’ll ask
            again only when you try an AI feature.
          </p>
          <p className="mt-5 text-gray-300">
            For privacy questions, contact <a href="mailto:info@barrelbook.app" className={privacyLink}>info@barrelbook.app</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
