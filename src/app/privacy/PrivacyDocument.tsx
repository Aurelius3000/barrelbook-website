import Link from "next/link";
import type { ReactNode } from "react";
import PrintButton from "@/components/PrintButton";

const sections = [
  ["introduction", "1. Introduction"],
  ["information-we-collect", "2. Information We Collect"],
  ["how-we-use", "3. How We Use Your Information"],
  ["sharing-and-visibility", "4. Sharing & Visibility"],
  ["compliance", "5. Compliance and Legal Restrictions"],
  ["rights-and-choices", "6. Your Rights & Choices"],
  ["data-retention", "7. Data Retention"],
  ["security", "8. Security"],
  ["children", "9. Children’s Privacy"],
  ["changes", "10. Changes to This Policy"],
  ["contact", "11. Contact Us"],
] as const;

export const privacyLink = "text-[#ffac68] underline underline-offset-4 hover:text-white";

export function PrivacyHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#333333] bg-[#0A0A0A]/95 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm text-gray-300 hover:text-white">← Back to Home</Link>
        <Link href="/">
          <img src="/BarrelBook%20Logo%20Large.png" alt="BarrelBook" className="h-6 w-auto" />
        </Link>
      </div>
    </header>
  );
}

export default function PrivacyDocument({ title, details, children }: {
  title: string;
  details: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white print:bg-white print:text-black">
      <PrivacyHeader />
      <div className="mx-auto max-w-5xl px-4 pt-24 pb-16 sm:px-6 lg:px-8 print:pt-0">
        <div className="mb-6 flex items-center justify-between text-sm text-gray-400 print:hidden">
          <nav aria-label="Breadcrumb" className="space-x-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-gray-300">Privacy Policy</span>
          </nav>
          <PrintButton className="hidden rounded-md border border-[#333333] px-3 py-1.5 hover:text-white sm:inline-flex" />
        </div>
        <h1 className="mb-2 text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
        <div className="mb-8 text-gray-300 print:text-black print:[&_a]:text-black">{details}</div>
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 print:block">
          <aside className="hidden lg:col-span-4 lg:block print:hidden">
            <nav aria-label="Policy sections" className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-auto rounded-lg border border-[#333333] bg-[#0F0F0F] p-4 text-sm">
              <div className="mb-2 text-gray-400">On this page</div>
              <ul className="space-y-2">
                {sections.map(([id, label]) => (
                  <li key={id}><a className="text-gray-300 hover:text-white" href={"#" + id}>{label}</a></li>
                ))}
              </ul>
            </nav>
          </aside>
          <article className="tos lg:col-span-8 text-gray-200 print:text-black [&_h2]:scroll-mt-24 [&_h2]:text-2xl [&_h2:not(:first-child)]:mt-10 [&_h2]:mb-3 [&_h3]:mt-6 [&_h3]:font-semibold [&_a]:underline [&_a]:text-[#ffac68] print:[&_a]:text-black">
            {children}
          </article>
        </div>
        <Link href="/" className="mt-10 inline-block rounded-md bg-[#a3480e] px-4 py-2 text-white hover:bg-[#8c3b0a] print:hidden">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
