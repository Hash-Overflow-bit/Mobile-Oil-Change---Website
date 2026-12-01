import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";
import { roadside } from "@/lib/roadside";
import { extendedDeposit, zoneRadiusMiles } from "@/lib/serviceArea";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy | European Mobile Lube",
  description:
    "How to cancel or reschedule a European Mobile Lube oil service, late-cancellation and no-show fees, weather rescheduling, roadside deposits and refunds.",
};

const lateFee = 25;
const noticeHours = 4;

const sections: LegalSection[] = [
  {
    id: "free-changes",
    title: "Free cancellation and rescheduling",
    content: (
      <>
        <p>
          Plans change. You can cancel or reschedule your appointment <strong>free of charge up to {noticeHours} hours
          before</strong> your booked time.
        </p>
        <p>
          The {noticeHours}-hour window lets us offer the time to another customer and plan our route. Rescheduling is
          subject to availability.
        </p>
      </>
    ),
  },
  {
    id: "how-to-cancel",
    title: "How to cancel or reschedule",
    content: (
      <>
        <p>Use whichever is easiest:</p>
        <ul>
          <li>The reschedule or cancel link in your booking confirmation email;</li>
          <li>
            Call or text us at <a href={site.phoneHref}>{site.phoneDisplay}</a>, or message us on WhatsApp at{" "}
            <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">
              {site.phone2Display}
            </a>
            ; or
          </li>
          <li>
            Email us at <a href={`mailto:${site.email}`}>{site.email}</a>.
          </li>
        </ul>
        <p>
          The time we receive your request is the time we use to apply this policy. Within {noticeHours} hours of your
          appointment, please call or text rather than email, so we see it in time.
        </p>
      </>
    ),
  },
  {
    id: "late-cancellations",
    title: "Late cancellations and no-shows",
    content: (
      <>
        <p>
          A <strong>${lateFee} fee</strong> applies if:
        </p>
        <ul>
          <li>You cancel or reschedule less than {noticeHours} hours before your appointment;</li>
          <li>Nobody is reachable and the vehicle is not at the service location when we arrive; or</li>
          <li>
            We cannot do the service because we cannot access the vehicle or keys, or the location is not suitable or
            not permitted, as described in our <Link href="/terms#location">Terms &amp; Conditions</Link>.
          </li>
        </ul>
        <p>The fee is added to your next booking. It is never charged twice.</p>
        <p>
          We understand emergencies happen. If you had a genuine emergency, tell us and we will consider waiving the
          fee.
        </p>
      </>
    ),
  },
  {
    id: "weather",
    title: "Weather",
    content: (
      <>
        <p>
          Light rain is usually fine, and we work under a covered driveway or carport where one is available. In heavy
          rain, snow, ice, high wind or extreme temperatures, it may not be safe or practical to work outdoors.
        </p>
        <p>
          We decide by the morning of your appointment and contact you to arrange a new time.{" "}
          <strong>Weather reschedules are always free.</strong>
        </p>
      </>
    ),
  },
  {
    id: "our-changes",
    title: "If we need to reschedule",
    content: (
      <p>
        Occasionally we may need to move your appointment, for example because of illness, a vehicle breakdown or an
        earlier job running long. We will contact you as early as we can and offer the next available time. There is no
        charge to you, and any deposit you paid is carried over to the new appointment or refunded in full if you
        prefer.
      </p>
    ),
  },
  {
    id: "deposits",
    title: "Extended-zone deposits",
    content: (
      <>
        <p>
          Oil services in our Extended zone ({zoneRadiusMiles.core}&ndash;{zoneRadiusMiles.extended} miles from
          Yonkers) for a <strong>single vehicle</strong> need a <strong>${extendedDeposit} deposit by Zelle</strong> to
          hold the slot. It is credited toward your total. It is not an extra charge. No deposit is needed when two or
          more vehicles are booked at the same address.
        </p>
        <ul>
          <li>
            <strong>You cancel or reschedule {noticeHours} or more hours before your appointment:</strong> we refund the
            deposit in full, or carry it over to your new time.
          </li>
          <li>
            <strong>You cancel late or are not there when we arrive:</strong> the deposit is kept and counts as the
            late-cancellation fee. You are not charged the fee again.
          </li>
          <li>
            <strong>We reschedule (for example, for weather):</strong> the deposit carries over or is refunded in full,
            as you prefer.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "roadside-deposits",
    title: "Roadside deposits",
    content: (
      <>
        <p>
          Roadside calls need a <strong>${roadside.deposit} deposit by Zelle</strong> before we dispatch. It is credited
          toward your total. It is not an extra charge.
        </p>
        <ul>
          <li>
            <strong>You cancel before our technician sets off:</strong> we refund the deposit in full.
          </li>
          <li>
            <strong>You cancel after we set off,</strong> or the vehicle is gone or nobody is there when we arrive: the
            deposit is kept to cover the trip.
          </li>
          <li>
            <strong>We cannot help or cannot reach you in a reasonable time:</strong> we refund the deposit in full.
          </li>
          <li>
            <strong>We cannot open a vehicle because ownership cannot be verified:</strong> the deposit is kept to cover
            the trip.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "payment-refunds",
    title: "Payment and refunds",
    content: (
      <>
        <p>
          You pay after your service is complete, so in most cases there is nothing to refund. You are only charged for
          work we complete and parts we fit with your agreement.
        </p>
        <h3>If we can&apos;t complete the service</h3>
        <p>
          If we cannot complete your oil change because of a reason on our side, you will not be charged for it. If we
          find a problem with the vehicle that stops us from continuing safely, such as a damaged drain plug or an
          active leak, we will explain it to you before going further. You will not be charged for an oil change that we
          did not complete.
        </p>
        <h3>If you&apos;re not satisfied</h3>
        <p>
          If you have a concern about the quality of a service, please contact us within 7 days. We will review it and,
          if the issue relates to our work, correct it at no charge or offer a full or partial refund, depending on the
          situation. See &ldquo;If something isn&apos;t right&rdquo; in our{" "}
          <Link href="/terms#concerns">Terms &amp; Conditions</Link>.
        </p>
        <h3>How refunds are paid</h3>
        <ul>
          <li>
            <strong>Card (paid online at booking):</strong> refunded to the original card. Banks usually show it
            within 5&ndash;10 business days.
          </li>
          <li>
            <strong>Zelle (including roadside deposits):</strong> refunded by Zelle to the account that paid, usually
            within 2 business days.
          </li>
          <li>
            <strong>Cash:</strong> refunded by Zelle or in cash, as agreed with you.
          </li>
        </ul>
      </>
    ),
  },
];

export default function CancellationPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <LegalPage
          policy="cancellation"
          title="Cancellation & Refund Policy"
          intro={
            <p>
              We keep this simple and fair. Give us {noticeHours} hours&apos; notice and changing your appointment
              costs nothing.
            </p>
          }
          summary={[
            `Cancel or reschedule free of charge up to ${noticeHours} hours before your appointment.`,
            `Late cancellations and no-shows have a $${lateFee} fee, added to your next booking.`,
            "Heavy rain or snow? We'll reschedule you for free. We decide by the morning of your appointment.",
            `Single-car bookings ${zoneRadiusMiles.core}–${zoneRadiusMiles.extended} miles out need a $${extendedDeposit} deposit, credited to your bill.`,
            `Roadside deposits ($${roadside.deposit}) are credited to your bill and refunded in full if you cancel before we set off.`,
            "You pay after the service, and you're never charged for work we didn't complete.",
          ]}
          sections={sections}
        />
      </main>
      <SiteFooter />
    </>
  );
}
