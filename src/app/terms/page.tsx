import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";
import { tiers, extraOilPerQuart, discounts, usd } from "@/lib/pricing";
import { travelFee, extendedDeposit, zoneRadiusMiles } from "@/lib/serviceArea";
import { roadside } from "@/lib/roadside";

export const metadata: Metadata = {
  title: "Terms & Conditions | European Mobile Lube",
  description:
    "The terms that apply when you book a mobile oil change or roadside service with European Mobile Lube in Westchester County, NY: booking, service location, pricing, payment, roadside rules, warranty records and text messages.",
};

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement to these terms",
    content: (
      <>
        <p>
          These Terms &amp; Conditions (the &ldquo;Terms&rdquo;) are an agreement between you and {site.name} (&ldquo;
          {site.name},&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo; or &ldquo;our&rdquo;), a mobile vehicle-maintenance
          business based at {site.address.street}, {site.address.city}, {site.address.region}.
        </p>
        <p>
          They apply when you use our website, book an appointment, receive a service from us or receive text messages
          from us. By booking or accepting a service, you confirm that you have read and agree to these Terms, our{" "}
          <Link href="/privacy">Privacy Policy</Link> and our{" "}
          <Link href="/cancellation-policy">Cancellation &amp; Refund Policy</Link>, which form part of these Terms.
        </p>
        <p>
          You must be at least 18 years old and the owner of the vehicle, or authorized by its owner, to book a
          service.
        </p>
      </>
    ),
  },
  {
    id: "services",
    title: "Our services",
    content: (
      <>
        <p>
          We provide two kinds of service for European vehicles in {site.area}: mobile full-synthetic oil services at
          a home, office or fleet lot you choose, and emergency roadside assistance (see{" "}
          <a href="#roadside">Roadside assistance</a>). Every standard oil service includes:
        </p>
        <ul>
          <li>Draining the old oil and refilling with an oil that meets your manufacturer&apos;s approved specification;</li>
          <li>A new oil filter that meets the manufacturer&apos;s specification;</li>
          <li>An electronic oil-service reminder reset, where your vehicle supports it;</li>
          <li>
            For passenger vehicles, a complimentary waterless exterior wash, glass wipe-down and tire shine (see{" "}
            <a href="#car-wash">Complimentary waterless wash</a>). Sprinter services include a cab and windshield
            wipe-down instead;
          </li>
          <li>A visual inspection checklist; and</li>
          <li>A digital service record.</li>
        </ul>
        <h3>What is not included</h3>
        <p>
          Unless we agree otherwise in writing, our services do not include diagnosing or clearing warning lights
          unrelated to the oil service, mechanical repairs, or any work beyond what you booked. Our inspection is
          visual only. It is not a diagnostic test or a safety certification, and it may not identify every issue.
        </p>
        <h3>Our right to decline or stop work</h3>
        <p>
          We may decline or stop a service if, in our reasonable judgment, the work cannot be done safely or properly.
          Examples include an unsafe or unlevel work area, a damaged drain plug, filter housing or undertray, an active
          leak or other fault, a vehicle that does not match the details provided, or conduct that makes our
          technicians feel unsafe. If this happens, we will explain why before we leave.
        </p>
      </>
    ),
  },
  {
    id: "booking",
    title: "Booking and appointments",
    content: (
      <>
        <p>
          Appointments are booked through our online scheduling system, which is provided by a third party (Acuity
          Scheduling), or by phone. A booking is confirmed only when you receive a confirmation from us.
        </p>
        <p>You agree to give accurate and complete information when booking, including:</p>
        <ul>
          <li>Your name, phone number and email address;</li>
          <li>The full service address and any access instructions;</li>
          <li>The vehicle&apos;s year, make, model and, where requested, its VIN (Vehicle Identification Number).</li>
        </ul>
        <p>
          We use your VIN to confirm the correct oil specification, oil capacity and filter. If the information you
          provide is wrong or incomplete and this affects the parts or price, we will tell you before starting work.
        </p>
        <p>
          Appointment times are arrival windows. We work on the road, so traffic, weather or an earlier job may delay
          us. If we expect to be significantly late, we will contact you. You may reschedule at no charge if a delay
          does not suit you.
        </p>
      </>
    ),
  },
  {
    id: "location",
    title: "Your service location",
    content: (
      <>
        <p>Because we come to you, you are responsible for making sure that the service location:</p>
        <ul>
          <li>
            Is a place where you are allowed to have vehicle maintenance done, with any permission needed from the
            property owner, landlord, homeowners&apos; association, building manager or employer;
          </li>
          <li>Is a level, paved or hard surface with safe space around the vehicle for us to work;</li>
          <li>Is not a public street or any location where this work is prohibited; and</li>
          <li>Gives us access to the vehicle at the booked time, with the keys or key fob available.</li>
        </ul>
        <p>
          You do not need to be present for the whole service if we have access to the vehicle and keys, but someone
          must be reachable by phone. If we cannot safely access the vehicle when we arrive, it may be treated as a
          late cancellation under our <Link href="/cancellation-policy">Cancellation &amp; Refund Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "pricing",
    title: "Pricing, quotes and travel fees",
    content: (
      <>
        <p>Our standard flat-rate prices are published on our website. At the date of these Terms they are:</p>
        <ul>
          {tiers.map((t) => (
            <li key={t.id}>
              <strong>{t.name}</strong>: ${t.price} per service. {t.oil}.
            </li>
          ))}
        </ul>
        <p>Please also note:</p>
        <ul>
          <li>
            <strong>Final price.</strong> Your final price is confirmed after we check your VIN. If your vehicle needs
            more oil than the tier includes, extra oil is {usd(extraOilPerQuart)} per quart. We will tell you about any
            change before work begins.
          </li>
          <li>
            <strong>Quotes.</strong> V10, V12 and other vehicles that do not fit a listed tier are priced by individual
            quote. A quote is valid only for the vehicle and service it describes.
          </li>
          <li>
            <strong>Travel.</strong> Travel for oil services is included in our Core zone (within about{" "}
            {zoneRadiusMiles.core} miles of our Yonkers base). Our Extended zone (about {zoneRadiusMiles.core}&ndash;
            {zoneRadiusMiles.extended} miles) has a ${travelFee.extended} travel fee, waived when two or more vehicles
            are serviced at the same address on the same visit. A single-vehicle booking in the Extended zone needs a $
            {extendedDeposit} deposit to hold the slot, credited to your bill (see our{" "}
            <Link href="/cancellation-policy#deposits">Cancellation Policy</Link>). Roadside travel rules are in{" "}
            <a href="#roadside">Roadside assistance</a>.
          </li>
          <li>
            <strong>Add-ons.</strong> Engine and cabin air filters and wiper blades (each from $20) are charged at the price
            shown when you book or as agreed with you before fitting.
          </li>
          <li>
            <strong>Tax.</strong> New York State and local sales tax is added where it applies, based on your service
            location.
          </li>
          <li>
            <strong>Discounts.</strong> We take ${discounts.multiVehicle} off per vehicle when two or more oil services
            are booked at the same location, and ${discounts.roadsideBundle} off when an oil service is combined with a
            roadside call. Discounts apply only as stated, cannot be combined unless we say so, and may change for
            future bookings.
          </li>
        </ul>
        <p>
          We may change our prices at any time. Changes do not affect a confirmed booking, except where the vehicle
          details provided were inaccurate.
        </p>
      </>
    ),
  },
  {
    id: "payment",
    title: "Payment",
    content: (
      <>
        <p>
          Payment is due when the service is complete. On site we accept cash and Zelle. You can also pay by credit or
          debit card online when you book; card payments are processed by our payment provider (Square), and we do not
          store your full card number.
        </p>
        <p>
          Roadside calls need a ${roadside.deposit} deposit by Zelle before we dispatch, as explained in{" "}
          <a href="#roadside">Roadside assistance</a>.
        </p>
        <p>
          If a payment is declined or not made, we may refuse future bookings until the balance is paid and may take
          reasonable steps to recover the amount owed.
        </p>
      </>
    ),
  },
  {
    id: "roadside",
    title: "Roadside assistance",
    content: (
      <>
        <p>
          Our roadside services are jump-starts with a battery test, flat-tire changes using your spare, emergency fuel
          delivery (up to 2 gallons), non-destructive lockout entry and AGM battery replacement. Current prices are
          shown on our website.
        </p>
        <h3>Distance, hours and deposit</h3>
        <ul>
          <li>
            Base prices apply within {roadside.baseRadiusMiles} miles of our Yonkers base. From{" "}
            {roadside.baseRadiusMiles} to {roadside.maxRadiusMiles} miles we add ${roadside.extendedFee}. Further out,
            we quote by phone before dispatching.
          </li>
          <li>
            We add ${roadside.afterHoursFee} for calls outside our standard hours or on Sunday. After-hours dispatch
            depends on availability.
          </li>
          <li>
            We ask for a ${roadside.deposit} deposit by Zelle before we dispatch. It is credited toward your total.
            How it is refunded is explained in our <Link href="/cancellation-policy">Cancellation &amp; Refund Policy</Link>
            .
          </li>
          <li>Arrival times we give are estimates and can change with traffic, weather and other calls.</li>
        </ul>
        <h3>Service-specific conditions</h3>
        <ul>
          <li>
            <strong>Lockouts:</strong> before opening a vehicle we must see a photo ID and reasonable proof that you
            own it or are authorized to use it. We may refuse if we cannot verify this. We use non-destructive tools,
            but we are not responsible for locks, seals or trim that were already damaged or worn.
          </li>
          <li>
            <strong>Flat tires:</strong> we fit your vehicle&apos;s own spare, which must be safe to use. We are not
            responsible for the condition of the spare. If your wheel-lock key is missing, we will try to remove the
            lock with the correct tool, but we cannot guarantee it.
          </li>
          <li>
            <strong>Fuel delivery:</strong> please confirm the correct fuel type for your vehicle when you call. Fuel
            delivery is meant to get you to a station, not to refill the tank.
          </li>
          <li>
            <strong>Jump-starts and batteries:</strong> we use protected jump packs suited to modern electronics. A
            jump-start does not fix an underlying electrical fault. Replacement batteries are charged in addition to
            the installation price, and battery registration is done where your vehicle supports it.
          </li>
        </ul>
        <p className="callout">
          If you are in danger, for example on a highway shoulder or after a collision, call 911 first. We may decline
          a roadside job if the location is not safe for our technician.
        </p>
      </>
    ),
  },
  {
    id: "car-wash",
    title: "Complimentary waterless wash",
    content: (
      <>
        <p>
          Passenger-vehicle oil services include a free waterless exterior wash, glass wipe-down and tire shine, done
          while the oil drains. We use a polymer waterless wash product and clean microfiber towels. No water or hose
          connection is needed.
        </p>
        <p>
          The wash is a courtesy clean, not a paint correction or detail. It does not remove existing scratches, swirl
          marks, chips or stains, and we are not responsible for them. We may skip or shorten it when it would not be
          safe for the paint, for example on heavy mud, road salt or sand, or in rain. The wash has no cash value and
          its price is not deducted if it is skipped.
        </p>
      </>
    ),
  },
  {
    id: "cancellations",
    title: "Cancellations, no-shows and weather",
    content: (
      <>
        <p>
          You may cancel or reschedule free of charge up to 4 hours before your appointment. Late cancellations and
          no-shows may be charged a fee. If heavy rain or snow makes it unsafe to work, we will reschedule you at no
          charge.
        </p>
        <p>
          Full details are in our <Link href="/cancellation-policy">Cancellation &amp; Refund Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "parts-records",
    title: "Oil, parts and service records",
    content: (
      <>
        <p>
          We use full-synthetic oils that meet the approval specification your vehicle&apos;s manufacturer requires
          (for example BMW Longlife, Mercedes-Benz 229.x or VW 50x.xx), and filters that meet the manufacturer&apos;s
          specification. Brands may vary based on availability. Unless you request otherwise, used oil and old filters
          are removed by us and are not returned.
        </p>
        <p>
          After each service we provide a digital service record showing the date, mileage, oil specification and
          filter used. We recommend that you keep it with your vehicle&apos;s maintenance history.
        </p>
      </>
    ),
  },
  {
    id: "warranty",
    title: "Manufacturer warranties",
    content: (
      <>
        <p>
          Under the federal Magnuson-Moss Warranty Act, a manufacturer generally cannot void your vehicle warranty only
          because routine maintenance was done by an independent provider, provided the correct specification oil and
          filter were used. Our service records are designed to document this.
        </p>
        <p>
          Warranty decisions are made by the manufacturer or dealer, not by us. We cannot guarantee how a manufacturer
          or dealer will handle a particular claim.
        </p>
      </>
    ),
  },
  {
    id: "vehicle-condition",
    title: "Your vehicle's existing condition",
    content: (
      <>
        <p>
          Older or previously serviced vehicles can have existing wear or damage that is not visible before we begin.
          We are not responsible for conditions that existed before our service, including:
        </p>
        <ul>
          <li>Existing oil leaks, seeping gaskets or worn seals;</li>
          <li>Stripped, cross-threaded or damaged drain plugs, oil pans or filter housings from earlier work;</li>
          <li>Cracked, brittle or missing undertrays, clips and fasteners;</li>
          <li>Warning lights or faults that were present before the service.</li>
        </ul>
        <p>
          If we notice a problem like this, we will tell you before continuing and record it in your service record.
          Where possible, we photograph the issue.
        </p>
      </>
    ),
  },
  {
    id: "concerns",
    title: "If something isn't right",
    content: (
      <>
        <p>
          We stand behind our work. If you believe there is a problem with a service we performed, such as a leak from
          the drain plug or filter, an incorrect oil level or damage you believe we caused, please:
        </p>
        <ul>
          <li>Stop driving the vehicle if it is not safe to drive, especially if a warning light comes on;</li>
          <li>
            Contact us as soon as possible, and within 7 days of the service, at {site.phoneDisplay} or {site.email};
            and
          </li>
          <li>
            Give us a reasonable opportunity to inspect the vehicle before any other repair is made, unless it is an
            emergency.
          </li>
        </ul>
        <p>
          If we find that the problem was caused by our work, we will correct it at no charge or, where correction is
          not practical, agree a fair resolution with you.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    title: "Insurance and limitation of liability",
    content: (
      <>
        <p>{site.name} is fully insured and carries commercial general liability insurance.</p>
        <p>
          To the fullest extent permitted by law, we are not liable for indirect, incidental or consequential losses,
          such as loss of use of your vehicle, rental costs, lost time or lost income, arising from our services or
          this website. Except where caused by our negligence or willful misconduct, our total liability for any claim
          relating to a service is limited to the amount you paid for that service.
        </p>
        <p>
          Nothing in these Terms limits or excludes any liability that cannot be limited or excluded under New York
          law, or any rights you have as a consumer that cannot be waived.
        </p>
      </>
    ),
  },
  {
    id: "environment",
    title: "Spills and used-oil disposal",
    content: (
      <>
        <p>
          We use drip protection while we work and clean up any oil spilled during our service. Used oil and oil
          filters are taken away and delivered to a licensed recycling facility, in line with applicable environmental
          rules.
        </p>
        <p>
          We are not responsible for stains or marks that existed before our visit, or that are caused by a leak from
          your vehicle that is unrelated to our work.
        </p>
      </>
    ),
  },
  {
    id: "photos",
    title: "Photos",
    content: (
      <p>
        We may take photos of your vehicle, such as the odometer, oil level, parts or any existing damage, to complete
        your service record and protect both of us. We will not publish photos that show your license plate, your
        home or you on our website or social media without your permission.
      </p>
    ),
  },
  {
    id: "sms",
    title: "Text message (SMS) terms",
    content: (
      <>
        <p>
          When you book with us and provide your mobile number, you can choose to receive text messages from {site.name}
          . These terms apply to our text messaging program.
        </p>
        <ul>
          <li>
            <strong>What we send.</strong> Appointment confirmations, arrival updates and reminders (for example, 2
            hours before your appointment), roadside dispatch updates, a follow-up after your service that may include
            a review link, and service reminders when your next oil change is due.
          </li>
          <li>
            <strong>Frequency.</strong> Message frequency varies, typically 2&ndash;5 messages per appointment plus
            occasional service-due reminders.
          </li>
          <li>
            <strong>Cost.</strong> Message and data rates may apply, according to your mobile plan.
          </li>
          <li>
            <strong>Opt out.</strong> Reply <strong>STOP</strong> to any message to stop receiving texts. We will send
            one message confirming you have unsubscribed. You can opt back in by replying <strong>START</strong>.
          </li>
          <li>
            <strong>Help.</strong> Reply <strong>HELP</strong> for help, or call us at {site.phoneDisplay}.
          </li>
          <li>
            <strong>Consent is optional.</strong> Agreeing to receive text messages is not a condition of booking or
            buying any service.
          </li>
          <li>
            <strong>Carriers.</strong> Mobile carriers are not liable for delayed or undelivered messages.
          </li>
        </ul>
        <p>
          We do not sell or share your mobile number or text-messaging consent with third parties for their marketing.
          See our <Link href="/privacy#sms">Privacy Policy</Link> for details.
        </p>
      </>
    ),
  },
  {
    id: "website",
    title: "Use of this website",
    content: (
      <>
        <p>
          The content of this website, including text, graphics, logos and design, belongs to {site.name} or is used
          with permission. You may view it for personal use. You may not copy, reproduce or use it commercially
          without our written permission.
        </p>
        <p>
          We try to keep information on this website, including prices and service areas, accurate and up to date,
          but it may contain errors and may change without notice. Tools such as the ZIP code checker and map are a
          guide only. Your booking confirmation is what applies to your appointment.
        </p>
        <p>
          The website may link to or load content from third parties, such as our booking provider and map tiles from
          OpenStreetMap. We are not responsible for third-party websites or services, which have their own terms.
        </p>
      </>
    ),
  },
  {
    id: "law",
    title: "Governing law and disputes",
    content: (
      <>
        <p>
          These Terms are governed by the laws of the State of New York, without regard to its conflict-of-law rules.
        </p>
        <p>
          If you have a concern, please contact us first. Most issues can be resolved quickly by talking to us. If we
          cannot resolve a dispute informally, it will be heard in the state courts located in Westchester County, New
          York, and you and we agree to their jurisdiction. Either of us may bring a qualifying claim in small claims
          court.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    content: (
      <p>
        We may update these Terms from time to time. The &ldquo;Last updated&rdquo; date at the top of this page shows
        when they last changed. The version in effect when you book applies to that booking. If any part of these
        Terms is found to be unenforceable, the remaining parts continue to apply.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <LegalPage
          policy="terms"
          title="Terms & Conditions"
          intro={
            <p>
              Clear terms for a simple service. This page explains what you can expect from us, what we need from
              you, and how booking, pricing, payment, roadside calls and text messages work.
            </p>
          }
          summary={[
            "We service your vehicle at a home, office or lot you choose in our Westchester service area. You make sure we're allowed to work there and can access the car.",
            "Prices are flat-rate and confirmed after a VIN check. Any change is agreed with you before we start.",
            "Passenger-car oil services include a free waterless wash. It's a courtesy clean, not a paint correction.",
            "Pay with cash or Zelle when the job is done, or by card online when you book.",
            `Roadside calls need a $${roadside.deposit} Zelle deposit to dispatch. Lockouts require photo ID and proof of ownership.`,
            "Free cancellation or rescheduling up to 4 hours before your appointment.",
            "We use manufacturer-approved oil and filters and give you a service record for your warranty file.",
            "If something isn't right, tell us within 7 days and we'll inspect it and make it right if it's ours.",
            "Text messages are optional. Reply STOP to opt out at any time.",
          ]}
          sections={sections}
        />
      </main>
      <SiteFooter />
    </>
  );
}
