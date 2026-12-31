import Link from "next/link";
import PrivacyDocument, { privacyLink } from "../PrivacyDocument";
import { policyEffectiveDate } from "../proposed-date";

export const metadata = {
  title: "Privacy Policy · December 30, 2026",
  robots: { index: false, follow: true },
  description: "How BarrelBook handles your information and the choices you have.",
};

export default function DecemberPolicyPage() {
  return (
    <PrivacyDocument
      title="Privacy Policy for BarrelBook"
      details={
        <>
          <p>Archived policy · Published {policyEffectiveDate}</p>
          <p className="mt-2 text-sm">
            <Link className={privacyLink} href="/privacy">Current policy</Link>
          </p>
          <aside aria-labelledby="policy-update" className="mt-6 rounded-xl border border-[#78441f] bg-[#21170f] p-5 sm:p-6 print:hidden">
            <h2 id="policy-update" className="text-xl font-semibold text-[#ffbd87]">What’s changed</h2>
            <p className="mt-2 leading-relaxed text-gray-100">
              We’re expanding the AI providers we use for existing features. For new requests,
              retention periods can vary by provider and service. Scan photos are never used to train AI models.
            </p>
            <p className="mt-2 leading-relaxed text-gray-100">
              As new email and push options become available, you can opt in separately.
              We may use your collection and app activity to tailor the messages you choose.
            </p>
            <p className="mt-3">
              <Link className={privacyLink} href="/ai-providers">AI Providers</Link>
            </p>
          </aside>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            <Link className={privacyLink} href="/privacy/2026-08-01">August 1, 2026 policy</Link>
            <Link className={privacyLink} href="/privacy/2025-09-17">September 17, 2025 policy</Link>
          </p>
        </>
      }
    >
      <h2 id="introduction">1. Introduction</h2>
      <p>This Privacy Policy explains how BarrelBook (“we,” “our,” or “us”) collects, uses, and protects your information when you use our mobile app (“the App”).</p>
      <p>By using the App, you agree to the practices described here. BarrelBook is a collection and social sharing app only — it does not allow buying, selling, trading, or shipping of alcohol.</p>
      <p>Some features described in this Policy may become available over time. We do not use or disclose your information for a feature-specific purpose described here unless and until that feature and its corresponding controls are available to you. Where we describe opt-in consent, that processing begins only after you provide it.</p>

      <h2 id="information-we-collect">2. Information We Collect</h2>
      <h3>Information You Provide</h3>
      <ul>
        <li><strong>Account Information:</strong> Email address, password, display name, and age verification (21+).</li>
        <li><strong>Communication Preferences:</strong> For new messaging options, we record your choices, when and how you made them and the wording you saw. We use your email address to deliver email and a device token to deliver push notifications.</li>
        <li><strong>Bottle Data:</strong> Information you add or confirm about bottles (brand, release, proof, fill level, notes, etc.).</li>
        <li><strong>Photos &amp; Media:</strong> Images you capture or upload of bottles.</li>
        <li><strong>Ask B.B. Conversations:</strong> Questions you ask, AI responses, and feedback you give. Conversation history is stored on your device, and Ask B.B. uses recent history to continue the conversation. Separately, and only if you opt in to the Ask B.B. improvement program, we collect limited information about how you use Ask B.B., and temporary copies of your future questions and answers are stored on our servers with your user ID and diagnostic metadata so a small number of authorized BarrelBook staff can review quality.</li>
      </ul>
      <h3>Information We Collect Automatically</h3>
      <ul>
        <li><strong>Device Information:</strong> Device type, operating system, and app version.</li>
        <li><strong>Usage Data:</strong> Features used, frequency of scans, and interactions with your catalog.</li>
        <li><strong>Log Data:</strong> Crash reports, error logs, and performance metrics.</li>
      </ul>
      <h3>Information from Third Parties</h3>
      <p><strong>AI Services:</strong> BarrelBook uses commercial AI providers to recognize labels, research bottles, answer Ask B.B. questions and suggest bottles for Flights. Depending on the feature, we may share selected label photos, questions, recent conversation history and relevant collection details, including tags and tasting notes. The available permission controls depend on your app version. We’re adding a shared AI permission screen so you can make one choice for these features. We select services and settings under which providers do not use your requests or results to train their general-purpose AI models. See our <Link href="/ai-providers">AI Providers</Link> page for the current list and links to their policies.</p>

      <h2 id="how-we-use">3. How We Use Your Information</h2>
      <p>We use your information to:</p>
      <ul>
        <li>Provide and improve the App’s features (cataloging, scanning, personal valuation).</li>
        <li>Sync your bottle data and photos across devices.</li>
        <li>Support offline use with background uploads when you reconnect.</li>
        <li>Allow you to share selected bottles or collections with friends you choose.</li>
        <li>If and when public-list features are available, publish lists you choose to make public.</li>
        <li>Match your scans to shared bottle reference records to improve accuracy and autofill, and use bottle facts read from labels and our own research to keep shared bottle reference data accurate. These are facts about bottles, not about you, and are not linked to your account in shared data.</li>
        <li>If you enable community contribution, use selected facts from your current and future catalog and lists — such as ratings, prices paid, corrections, and bottle details — to improve shared bottle information and to compute de-identified, aggregate statistics (such as how many collectors track a bottle and median prices) shown in the App and on public bottle pages.</li>
        <li>If and when featured-photo functionality is available, display photos you choose to feature on public bottle pages.</li>
        <li>If and when connected-service functionality is available, provide connections you authorize to third-party services (such as AI assistants) through our API.</li>
        <li>Answer Ask B.B. questions using relevant catalog details and suggest tasting flights based on your bottles, tasting notes and tags.</li>
        <li>If and when the Ask B.B. improvement program is available, and with your separate opt-in consent, collect Ask B.B. usage information and review conversations to evaluate and improve the feature.</li>
        <li>Send important notices, such as security alerts or updates to Terms.</li>
        <li>With your permission, send collection tips, feature reminders, news, research and beta invitations, and occasional member offers by email or push notification. We may use your collection and app activity, such as features you’ve tried, to tailor the messages you choose. An invitation does not enroll you in a study or test.</li>
      </ul>
      <p>We do not use your information to enable alcohol sales or trades.</p>

      <h2 id="sharing-and-visibility">4. Sharing &amp; Visibility</h2>
      <h3>Private by Default</h3>
      <p>Your catalog, photos, and notes are private unless you choose to share them.</p>
      <h3>Friend Sharing</h3>
      <p>If you share bottles or collections with friends, those users will see the shared photos, data, and notes. We cannot prevent recipients from saving or redistributing your content outside the App.</p>
      <h3>Public Lists (Opt-In)</h3>
      <ul>
        <li>If public-list features are available, you may choose to publish certain lists (such as a Want List) to a public link.</li>
        <li>Anyone with the link can view it — no account needed — and links can be forwarded, copied, cached, or indexed, so treat a published list as public.</li>
        <li>The page always shows the list’s current contents: every item on the list, with item details, target prices, public notes, your display name, and photo thumbnails.</li>
        <li>Private notes, your other lists, and your catalog are never included.</li>
        <li>You can revoke or regenerate the link at any time; revoking stops future access, but copies made while the list was public may persist.</li>
      </ul>
      <h3>Aggregate Statistics</h3>
      <ul>
        <li>Your individual catalog, photos, notes, and entries are never made publicly visible unless you publish them yourself.</li>
        <li>If we offer community statistics and you enable contribution, we may publish anonymous, aggregated statistics computed across many users (for example, “tracked by 340 collectors, median paid $189”) in the App and on public bottle pages.</li>
        <li>These statistics never include your name, photos, notes, or any individual entry.</li>
        <li>Community statistics are computed only from users who have enabled contribution, and the contribution controls are provided before this processing begins.</li>
      </ul>
      <h3>Community Contribution (Opt-In)</h3>
      <ul>
        <li>If community contribution is available and you enable it, selected facts from your catalog and lists — bottle details, ratings, corrections, and prices you paid (which you can exclude at any time in settings) — feed shared bottle information, combined with contributions from other collectors.</li>
        <li>Contribution records are kept internally attributable to your account so we can honor withdrawal, deletion, and quality controls, but they are never shown to other users, and shared results never identify you or any individual transaction.</li>
        <li>You can contribute facts without sharing prices paid, and you can turn contribution off at any time; previously published de-identified statistics may persist.</li>
      </ul>
      <h3>Aggregated &amp; De-identified Data</h3>
      <ul>
        <li>If we publish community statistics, they are aggregated and de-identified: they are computed across many users, are only shown when enough collectors track a bottle, and cannot reasonably be used to identify you.</li>
        <li>De-identified data is not personal information.</li>
        <li>We maintain it in de-identified form, will not attempt to re-identify it, and require the same of our service providers.</li>
      </ul>
      <h3>Featured Photos (Opt-In, Per Photo)</h3>
      <ul>
        <li>If featured-photo functionality is available, you can choose to feature individual photos of yours on public bottle pages — we may suggest a photo, but it appears only if you approve it.</li>
        <li>A featured photo is visible to anyone on the internet and is shown with your display name or anonymously — your choice.</li>
        <li>We remove location and other hidden metadata before display, and we review photos before they appear.</li>
        <li>You can unfeature a photo at any time, and deleting your account removes your featured photos; copies made while public may persist.</li>
      </ul>
      <h3>Services You Connect (Opt-In)</h3>
      <ul>
        <li>If connected-service functionality is available and you connect a third-party AI assistant or other service to your BarrelBook account (for example, through our API or MCP), the data you authorize it to access is disclosed to that service at your direction.</li>
        <li>Its use of your data — including any retention or model-training behavior — is governed by your agreement with that provider, not this policy.</li>
        <li><strong>Access is read-only:</strong> a connected service can request the information you approve from your catalog but cannot modify it.</li>
        <li>BarrelBook does not receive your conversations with the connected service; we receive only the requests it makes to your catalog.</li>
        <li>You can review and revoke access in the connected service’s settings.</li>
      </ul>
      <h3>Third Parties</h3>
      <ul>
        <li>We do not sell or rent your personal information.</li>
        <li>Limited third-party services (e.g., AI providers, Firebase) process data only as needed to provide features. These providers are contractually bound to protect your information.</li>
        <li>Our email and notification providers receive the contact or device details, preferences and message content needed to deliver messages and honor your choices.</li>
      </ul>

      <h2 id="compliance">5. Compliance and Legal Restrictions</h2>
      <ul>
        <li>BarrelBook is not a marketplace and does not allow buying, selling, trading, bartering, auctioning, or shipping of alcohol.</li>
        <li>We prohibit and may remove any content that attempts to arrange unlicensed transactions.</li>
        <li>Users are responsible for complying with all alcohol laws in their jurisdiction.</li>
      </ul>

      <h2 id="rights-and-choices">6. Your Rights &amp; Choices</h2>
      <ul>
        <li><strong>Access &amp; Correction:</strong> You can view and edit your account and catalog entries at any time.</li>
        <li><strong>Deletion:</strong> You may delete your account through the App. We will remove your personal information after a reasonable retention period. Aggregate statistics computed before deletion are not linked to you and may persist.</li>
        <li><strong>Sharing Controls:</strong> You decide whether to share bottles or collections with friends, and whether to publish lists publicly. You can revoke a public link at any time.</li>
        <li><strong>Community Contribution:</strong> If available, you choose whether your data contributes to shared bottle information and aggregate statistics, and separately whether your prices paid are included. You can change either at any time in settings.</li>
        <li><strong>Featured Photos:</strong> If available, you choose which photos, if any, appear on public bottle pages, and you can unfeature them at any time.</li>
        <li><strong>Connected Services:</strong> You can review and revoke access in the connected service’s settings.</li>
        <li><strong>AI Features:</strong> You can manage Ask B.B. in Settings on supported versions. When the shared AI control becomes available, you can use it in Settings to allow or turn off AI features. Turning off AI stops future requests but cannot recall information already sent.</li>
        <li><strong>Communications:</strong> As new email and push options become available, you can opt in separately and change your choices in Settings at any time. Each marketing email also has an unsubscribe link. Existing friend alerts and first-bottle reminders do not sign you up for new messages. Declining marketing does not affect your subscription, collection or AI choices. You may still receive important account, security and policy notices.</li>
        <li><strong>Ask B.B. Improvement Program:</strong> If available, participation (usage analytics and conversation review) is opt-in, applies only to future conversations, and is never required to use Ask B.B. You can withdraw consent and delete captured conversations at any time in settings. Opting out does not turn off conversation history or Ask B.B. itself.</li>
      </ul>

      <h2 id="data-retention">7. Data Retention</h2>
      <ul>
        <li><strong>Bottle Photos &amp; Data:</strong> Stored as long as your account is active.</li>
        <li><strong>Shared Content:</strong> Remains accessible to friends you shared with unless you delete it or revoke access.</li>
        <li><strong>Published Lists:</strong> Remain publicly accessible until you revoke or regenerate the link or delete the list; links do not expire automatically. Copies or caches made while public may persist beyond our control.</li>
        <li><strong>Featured Photos:</strong> Displayed until you unfeature them or delete your account. Copies or caches made while public may persist beyond our control.</li>
        <li><strong>AI Processing:</strong> Photos sent for AI extraction are never used to train AI models. Third-party AI providers may retain information in accordance with their applicable policies and agreements. See our <Link href="/ai-providers">AI Providers</Link> page for additional information.</li>
        <li><strong>Ask B.B. Review Transcripts (opt-in):</strong> Retained for up to 30 days; access-audit logs are kept for 90 days. Encrypted disaster-recovery backups may persist for up to 14 weeks before automatic deletion.</li>
        <li><strong>Communication Records:</strong> We keep records of your choices only as long as needed to document permission, honor opt-outs and meet legal obligations. After account deletion, we may keep a limited record for opt-outs or legal obligations.</li>
      </ul>

      <h2 id="security">8. Security</h2>
      <p>We use industry-standard safeguards to protect your data:</p>
      <ul>
        <li><strong>In Transit:</strong> TLS 1.3 encryption</li>
        <li><strong>At Rest:</strong> AES-256 encryption</li>
        <li><strong>Storage and Processing:</strong> BarrelBook stores your account records and collection photos in the United States. AI providers may process requests in the United States or other countries.</li>
      </ul>
      <p>No system is completely secure; we cannot guarantee absolute protection.</p>

      <h2 id="children">9. Children’s Privacy</h2>
      <p>The App is not intended for anyone under the legal drinking age in their jurisdiction (21+ in Georgia and most U.S. states). We do not knowingly collect information from underage users.</p>

      <h2 id="changes">10. Changes to This Policy</h2>
      <p>We may update this Privacy Policy from time to time. If material changes are made, we will notify you through:</p>
      <ul>
        <li>In-app notifications, and</li>
        <li>Email (if you have a registered account).</li>
      </ul>

      <h2 id="contact">11. Contact Us</h2>
      <p>If you have questions about this Privacy Policy, please contact us:</p>
      <p><strong>Email:</strong> <a href="mailto:info@barrelbook.app">info@barrelbook.app</a> | Developer: BarrelBook, LLC</p>
    </PrivacyDocument>
  );
}
