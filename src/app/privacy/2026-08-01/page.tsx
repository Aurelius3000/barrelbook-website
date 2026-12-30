import Link from "next/link";
import PrivacyDocument, { privacyLink } from "../PrivacyDocument";
import AugustPolicy from "./AugustPolicy";

export const metadata = {
  title: "Privacy Policy · August 1, 2026",
  robots: { index: false, follow: true },
};

export default function AugustPolicyPage() {
  return (
    <PrivacyDocument
      title="Privacy Policy for BarrelBook"
      details={
        <>
          <p>Last Updated: August 1, 2026</p>
          <p className="mt-2 text-sm">
            <Link href="/privacy" className={privacyLink}>Current policy</Link>
            {" · "}
            <Link href="/privacy/2025-09-17" className={privacyLink}>September 17, 2025</Link>
          </p>
        </>
      }
    >
      <AugustPolicy />
    </PrivacyDocument>
  );
}
