import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Quick Mobile Euro Lube",
  description:
    "How Quick Mobile Euro Lube collects, uses, shares and protects your personal information, including text-message (SMS) privacy, and the choices you have.",
};

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    content: (
      <>
        <p>
          This Privacy Policy explains how {site.name} (&ldquo;we,&rdquo; &ldquo;us&rdquo; or &ldquo;our&rdquo;),
          operated by {site.legalName} (doing business as {site.name}) and based at {site.address.street}, {site.address.city}, {site.address.region}, collects, uses, shares and
          protects personal information when you visit our website, book an appointment, receive a service or
          communicate with us.
        </p>
        <p>
          It should be read with our <Link href="/terms">Terms &amp; Conditions</Link>.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    content: (
      <>
        <h3>Information you give us</h3>
        <ul>
          <li>
            <strong>Contact details:</strong> your name, mobile phone number and email address.
          </li>
          <li>
            <strong>Service location:</strong> the address where you want the service done and any access notes.
          </li>
          <li>
            <strong>Vehicle details:</strong> year, make, model, VIN, mileage and any notes you add about the vehicle.
          </li>
          <li>
            <strong>Booking details:</strong> the service you choose, appointment time, payment preference and your
            messages to us.
          </li>
          <li>
            <strong>Roadside calls:</strong> where your vehicle is (an address, landmark or a location you text us),
            and, for lockouts, the photo ID and proof of ownership we check before opening the vehicle. We look at ID
            to verify it and do not keep a copy unless you send one to us.
          </li>
        </ul>

        <h3>Information created when we service your vehicle</h3>
        <ul>
          <li>Service records: date, mileage, oil specification, filter and the inspection checklist.</li>
          <li>Photos of the vehicle, such as the odometer, oil level, parts or existing damage.</li>
          <li>Payment records: amount, method, date and the last digits of a card where applicable.</li>
        </ul>

        <h3>Payment information</h3>
        <p>
          Card payments made online when you book are processed by our payment provider (Square). We do not receive
          or store your full card number. Zelle payments, including roadside deposits, are made through your own bank,
          and we only see the details your bank shares with the recipient, such as your name and the amount.
        </p>

        <h3>Information collected automatically</h3>
        <p>
          Like most websites, our hosting provider records basic technical information when you visit, such as your IP
          address, browser type, device type, pages viewed and the time of your visit. This is used to run, secure and
          improve the website.
        </p>
        <p>
          We also use Google Analytics to understand how the website is used: which pages are viewed, how visitors
          find us, roughly where they are (city level), what device and browser they use, and which buttons they
          tap, such as Book Now, call, text or WhatsApp. On the booking page we record, without your name or ZIP
          code, that a ZIP check was done and whether we cover it, which engine size was chosen and that the
          calendar was opened.
        </p>
        <p>
          The ZIP code checker on our website runs entirely in your browser. The ZIP code you type is not sent to us.
        </p>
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
          <li>Schedule, confirm, remind you of and carry out your appointment;</li>
          <li>Confirm the correct oil, filter and price for your vehicle using your VIN;</li>
          <li>Find and get to your service location, or to your vehicle on a roadside call;</li>
          <li>Take payment and keep accounting and tax records;</li>
          <li>Provide your service record and keep your vehicle&apos;s maintenance history;</li>
          <li>Tell you when your next service is due, if you have agreed to receive reminders;</li>
          <li>Answer your questions and handle any concerns about a service;</li>
          <li>Ask for feedback or a review after your service;</li>
          <li>Protect our business, customers and technicians, and prevent fraud or misuse; and</li>
          <li>Meet our legal, tax and insurance obligations.</li>
        </ul>
        <p>We do not use your information for automated decisions that have legal or similarly significant effects on you.</p>
      </>
    ),
  },
  {
    id: "sms",
    title: "Text messages and your mobile number",
    content: (
      <>
        <p>
          If you agree to receive text messages, we use your mobile number to send a booking confirmation,
          one reminder before your appointment and one follow-up after your service asking for a review. Our text messages
          are sent through a messaging provider (Twilio).
        </p>
        <p className="callout">
          <strong>
            We do not sell, rent or share mobile phone numbers or text-messaging opt-in data and consent with third
            parties or affiliates for their marketing or promotional purposes.
          </strong>{" "}
          Text-messaging originator opt-in data and consent will not be shared with any third parties, except service
          providers that help us send messages on our behalf.
        </p>
        <p>
          You can stop text messages at any time by replying <strong>STOP</strong>. Reply <strong>HELP</strong> for
          help. Message and data rates may apply. See the{" "}
          <Link href="/terms#sms">text message terms</Link> for full details.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "How we share information",
    content: (
      <>
        <p>
          <strong>We do not sell your personal information.</strong> We share it only as described below.
        </p>
        <h3>Service providers</h3>
        <p>
          We use trusted companies that process information on our behalf to run our business. They may use it only
          to provide their services to us. They include:
        </p>
        <ul>
          <li>Online scheduling (Acuity Scheduling, a Squarespace company);</li>
          <li>Payment processing (Square);</li>
          <li>Text messaging (Twilio);</li>
          <li>WhatsApp (Meta), if you choose to message us there. Those chats are covered by WhatsApp&apos;s own terms and privacy policy;</li>
          <li>Workflow automation that moves booking details between our tools (Zapier);</li>
          <li>Email, file storage and customer-records software;</li>
          <li>Website analytics (Google Analytics); and</li>
          <li>Website hosting.</li>
        </ul>
        <p>
          Each of these providers has its own privacy policy that governs how it handles information. For example,
          when you book online, the booking form is provided by our scheduling provider and is also subject to its
          privacy policy.
        </p>
        <h3>Other cases</h3>
        <ul>
          <li>
            <strong>Legal reasons:</strong> when required by law, court order or a valid request from a public
            authority, or to protect the rights, property or safety of our customers, technicians or business.
          </li>
          <li>
            <strong>Insurance:</strong> with our insurer, if needed to handle a claim relating to a service.
          </li>
          <li>
            <strong>Business changes:</strong> if our business is sold or merged, customer records may transfer to the
            new owner, who must continue to protect them as described in this policy.
          </li>
          <li>
            <strong>With your permission:</strong> in any other case where you ask us to or agree to it.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies, analytics and maps",
    content: (
      <>
        <p>
          Our website uses Google Analytics 4, a web analytics service provided by Google. It sets cookies (such as
          &ldquo;_ga&rdquo;) in your browser and sends Google information about your visit, such as pages viewed,
          the buttons you tap, your approximate location, your device and browser, and your IP address. We use this
          only to measure and improve the website. We do not use it for advertising and we do not run advertising
          pixels on the site.
        </p>
        <p>
          You can block or delete cookies in your browser settings, or install Google&apos;s{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener noreferrer">
            Google Analytics opt-out browser add-on
          </a>
          . If we add advertising tools in the future, we will update this policy first and, where required, ask for
          your consent.
        </p>
        <p>
          The service-area map loads map images from OpenStreetMap&apos;s servers. As with any image request, those
          servers receive your IP address and browser details. OpenStreetMap&apos;s own privacy policy applies to that
          information.
        </p>
        <p>
          Our online booking provider may use cookies needed to make booking work. These are governed by its own
          policy.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep information",
    content: (
      <>
        <p>We keep personal information only for as long as we need it for the purposes in this policy:</p>
        <ul>
          <li>
            <strong>Service and vehicle records:</strong> for as long as you remain a customer, so we can keep your
            maintenance history, and for up to 7 years after your last service for tax, insurance and legal reasons.
          </li>
          <li>
            <strong>Payment and accounting records:</strong> as long as required by tax law, generally up to 7 years.
          </li>
          <li>
            <strong>Messages and enquiries that did not lead to a booking:</strong> up to 2 years.
          </li>
        </ul>
        <p>When information is no longer needed, we delete it or make it anonymous.</p>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect information",
    content: (
      <>
        <p>
          We use reasonable administrative, technical and physical safeguards to protect personal information. These
          include access controls on our accounts, using reputable service providers with strong security, and limiting
          access to people who need it to serve you.
        </p>
        <p>
          No method of storage or transmission is completely secure. If a security breach affects your personal
          information, we will notify you as required by New York law.
        </p>
      </>
    ),
  },
  {
    id: "your-choices",
    title: "Your choices and rights",
    content: (
      <>
        <p>Wherever you live, you can ask us to:</p>
        <ul>
          <li>Tell you what personal information we hold about you and give you a copy;</li>
          <li>Correct information that is inaccurate or incomplete;</li>
          <li>
            Delete your information, unless we need to keep it for legal, tax or insurance reasons or to resolve a
            dispute; and
          </li>
          <li>Stop sending you text messages, service reminders or marketing emails.</li>
        </ul>
        <p>
          To make a request, contact us using the details below. We may need to confirm your identity before acting on
          a request. We aim to respond within 30 days. We will not treat you differently for exercising these rights.
        </p>
        <p>
          You can opt out of text messages at any time by replying <strong>STOP</strong>, and out of marketing emails
          by using the unsubscribe link in the email.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children's privacy",
    content: (
      <p>
        Our services are for adults who own or are responsible for a vehicle. We do not knowingly collect personal
        information from children under 13. If you believe a child has given us personal information, please contact
        us and we will delete it.
      </p>
    ),
  },
  {
    id: "links",
    title: "Links to other websites",
    content: (
      <p>
        Our website may link to other websites, such as our booking provider, review sites or social media. We are not
        responsible for the privacy practices of those websites. Please read their privacy policies.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time. The &ldquo;Last updated&rdquo; date at the top of this
        page shows when it last changed. If we make a significant change in how we use personal information, we will
        let you know before it takes effect, for example by email or a notice on this website.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <LegalPage
          policy="privacy"
          title="Privacy Policy"
          intro={
            <p>
              We collect only what we need to look after your vehicle, and we never sell it. This policy explains
              what we collect, why, who helps us handle it, and how you stay in control.
            </p>
          }
          summary={[
            "We collect your contact details, service address and vehicle details (including VIN) so we can book and complete your oil change.",
            "We never sell your personal information.",
            "We never share your mobile number or text-message consent with anyone for their marketing.",
            "Card payments made online are handled by Square. We never see or store your full card number.",
            "We use Google Analytics to see how the website is used (pages and button taps, never your name or ZIP code). We run no advertising cookies or pixels.",
            "You can ask to see, correct or delete your information, and reply STOP to end text messages at any time.",
          ]}
          sections={sections}
        />
      </main>
      <SiteFooter />
    </>
  );
}
