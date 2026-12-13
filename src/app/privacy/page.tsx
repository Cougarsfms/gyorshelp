import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { LegalDocument, type LegalSection } from "@/components/legal/legal-document";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Gyors (operated by Cougars Facility Management LLP) collects, uses, stores, and protects your personal information across our website and mobile apps.",
  alternates: { canonical: "/privacy" },
};

const lastUpdated = "December 2026";

const sections: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    content: (
      <>
        <p>
          <strong>{siteConfig.legalName}</strong> (&quot;Company,&quot; &quot;we,&quot;
          &quot;us,&quot; or &quot;our&quot;) owns and operates the{" "}
          <strong>Gyors</strong> platform, including the website (
          <strong>www.gyorshelp.com</strong>), the <strong>Gyors</strong> customer mobile
          application, and the <strong>GYORS Expert</strong> service provider mobile
          application (collectively, the &quot;Platform&quot;).
        </p>
        <p>
          This Privacy Policy explains how {siteConfig.legalName} collects, uses, stores,
          discloses, and safeguards your personal and device data in compliance with the
          Information Technology Act, 2000, the SPDI Rules, 2011, Google Play User Data
          policies, and Apple App Store privacy guidelines. By using Gyors, you agree to the
          practices described in this policy.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    content: (
      <>
        <p>We collect only the information necessary to deliver doorstep home services:</p>
        <ul>
          <li>
            <strong>Account &amp; Personal Information:</strong> name, mobile number, email
            address (optional), user/account ID, profile photo, saved home/service addresses,
            and (for GYORS Expert service providers) KYC verification documents.
          </li>
          <li>
            <strong>Booking &amp; Communication Information:</strong> service type, schedule,
            special instructions, ratings, reviews, and in-app chat/AI concierge or support
            messages.
          </li>
          <li>
            <strong>Payment Information:</strong> booking amounts, wallet/coupon ledger,
            transaction IDs, and billing details processed securely via PCI-compliant payment
            partners (such as Razorpay). We do not store raw card numbers, CVV, or UPI PINs.
          </li>
          <li>
            <strong>Location Data:</strong> with your permission, approximate and precise GPS
            location to verify serviceability, pin your doorstep address, match nearby
            professionals, and show live arrival tracking. For GYORS Expert partners who toggle
            &quot;Online&quot; or have an active job, background location updates enable nearby
            job dispatch and customer arrival ETA tracking.
          </li>
          <li>
            <strong>Device &amp; Usage Data:</strong> push notification tokens (FCM / APNs),
            IP address, browser/OS metadata, app version, and interaction logs for security
            and reliability.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    content: (
      <>
        <p>We use personal information to:</p>
        <ul>
          <li>Authenticate accounts (OTP login) and process/fulfil service bookings</li>
          <li>Verify partner KYC identity and prevent fraud or misuse</li>
          <li>Match customers with nearby verified service professionals</li>
          <li>Send real-time booking confirmations, dispatch alerts, and support messages</li>
          <li>Process payments, refunds, and GST invoicing</li>
          <li>Improve platform reliability, safety, and customer experience</li>
          <li>Comply with Indian legal, tax, and regulatory obligations</li>
        </ul>
      </>
    ),
  },
  {
    id: "sharing",
    title: "How we share information",
    content: (
      <>
        <p>We may share information only as required to operate the Platform with:</p>
        <ul>
          <li>
            <strong>Service professionals</strong> — limited details needed to complete your
            booking (name, service address, contact number, service requirements)
          </li>
          <li>
            <strong>Payment processors</strong> — such as Razorpay, to process UPI, card, and
            net banking transactions securely
          </li>
          <li>
            <strong>Technology partners</strong> — cloud hosting, SMS/OTP delivery, push
            notification services, and customer support providers under strict confidentiality
            obligations
          </li>
          <li>
            <strong>Legal authorities</strong> — when required by applicable law or to protect
            user safety, rights, and security
          </li>
        </ul>
        <p>
          <strong>{siteConfig.legalName}</strong> does not sell your personal information to
          third parties.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "Data retention and account deletion",
    content: (
      <>
        <p>
          We retain personal data only as long as necessary to provide services, comply with
          legal obligations, resolve disputes, and enforce our agreements. You may permanently
          delete your Gyors account and associated personal data at any time:
        </p>
        <ul>
          <li>
            <strong>In-App Deletion (Immediate):</strong> Customer App →{" "}
            <strong>Profile → Settings → Delete Account</strong>; GYORS Expert Provider App →{" "}
            <strong>Side Menu → Delete Account</strong>.
          </li>
          <li>
            <strong>Web / Email Deletion Request:</strong> Submit a request at{" "}
            <a
              href={siteConfig.deleteAccountUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Gyors Account &amp; Data Deletion Page
            </a>{" "}
            or email{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
              {siteConfig.email}
            </a>{" "}
            (processed within 7 business days).
          </li>
          <li>
            <strong>Deleted vs. Retained Data:</strong> Your profile details, phone number,
            email, saved addresses, location pings, and push tokens are permanently erased or
            anonymized. Anonymized booking/GST/payment invoices are retained for up to{" "}
            <strong>7 years</strong> as required under Indian tax and accounting laws, and
            fraud/dispute logs for up to <strong>90 days</strong>.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    content: (
      <p>
        We implement industry-standard technical and organisational safeguards — including
        HTTPS/TLS encryption in transit, role-based access controls, and regular security
        reviews — to protect your personal data. While no transmission over the internet is
        100% secure, we work continuously to safeguard your information.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    content: (
      <>
        <p>Depending on applicable law, you have the right to:</p>
        <ul>
          <li>Access and receive a copy of your personal data</li>
          <li>Correct inaccurate or incomplete profile information</li>
          <li>Request permanent deletion of your account and personal data</li>
          <li>Withdraw consent for location permissions or promotional communications</li>
          <li>Raise a grievance with our Grievance Officer</li>
        </ul>
        <p>
          To exercise these rights, email us at{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
            {siteConfig.email}
          </a>{" "}
          or use the in-app account settings.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and tracking",
    content: (
      <p>
        Our website uses cookies and similar technologies to remember preferences, analyse
        traffic, and improve performance. You can control cookies through your browser
        settings. Disabling certain cookies may affect site functionality.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children's privacy",
    content: (
      <p>
        Gyors is intended strictly for users aged 18 years and older. We do not knowingly
        collect personal information from minors. If you believe we have collected data from
        someone under 18, please contact us and we will delete it promptly.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time. We will post the revised version
        on this page and update the &quot;Last updated&quot; date. Material changes may be
        communicated via email or in-app notification. Continued use after changes constitutes
        acceptance of the updated policy.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Grievance Officer & contact us",
    content: (
      <>
        <p>
          For privacy questions, data deletion requests, or grievances under the Information
          Technology Act, 2000, contact:
        </p>
        <p>
          <strong>{siteConfig.legalName}</strong> (Operating <strong>{siteConfig.name}</strong>)
          <br />
          Registered Office: {siteConfig.address}
          <br />
          Grievance Officer: {siteConfig.grievanceOfficer}
          <br />
          Privacy Support Email:{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
            {siteConfig.email}
          </a>
          <br />
          Grievance Email:{" "}
          <a
            href={`mailto:${siteConfig.grievanceEmail}`}
            className="text-primary hover:underline"
          >
            {siteConfig.grievanceEmail}
          </a>
          <br />
          Phone:{" "}
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="text-primary hover:underline"
          >
            {siteConfig.phone}
          </a>
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        align="left"
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How Gyors (operated by ${siteConfig.legalName}) collects, uses, and protects your personal information.`}
      />
      <LegalDocument sections={sections} lastUpdated={lastUpdated} />
    </>
  );
}
