import Link from "next/link";
import AugustPolicy from "./2026-08-01/AugustPolicy";
import PrivacyDocument, { privacyLink } from "./PrivacyDocument";

export const metadata = {
  title: "Privacy Policy",
  description: "How BarrelBook handles your information and the choices you have.",
};

export default function PrivacyPage() {
  return (
    <PrivacyDocument
      title="Privacy Policy for BarrelBook"
      details={
        <>
          <p>Current version · August 1, 2026</p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <span>Policy archive</span>
            <Link className={privacyLink} href="/privacy/2026-12-30">December 30, 2026</Link>
            <Link className={privacyLink} href="/privacy/2025-09-17">September 17, 2025</Link>
          </p>
        </>
      }
    >
      <AugustPolicy />
    </PrivacyDocument>
  );
}
