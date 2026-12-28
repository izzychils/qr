import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { PageShell, Section, Bullets } from "@/components/marketing/page-shell";

export const metadata = pageMetadata({
  title: "About",
  path: "/about",
  description:
    "Sideplate is restaurant software: the menu, the order, the receipt and the bill on every table.",
});

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About / the company behind the plate"
      title="A calmer dining room, one table at a time."
      intro={`Sideplate is a restaurant ordering and table management system built in ${site.location}. It replaces the walk-and-wait loop of taking orders by hand with one shared system for guests, the pass and the front desk.`}
      meta={`${site.location}. Live now.`}
    >
      <Section title="What Sideplate does">
        <p>
          Every table carries a code. A guest scans it, the menu opens in their browser, and
          their order lands at the pass as one ticket. No app download, no account, no waiter
          walking back and forth to confirm a dish.
        </p>
        <p>
          Staff get one dashboard for the whole room: live tickets, table status, the bill for
          each table and the menu behind all of it. The guest, the kitchen and the front desk
          read from the same order instead of three separate versions of it.
        </p>
      </Section>

      <Section title="Who it is for">
        <Bullets
          items={[
            "Independent restaurants that run one room and cannot absorb a slow, mis-keyed pass.",
            "Restaurant groups that want the same service standard and menu controls across sites.",
            "Front-of-house and kitchen teams who need one shared view of every open table.",
            "Guests who would rather order from their own phone than flag someone down.",
          ]}
        />
      </Section>

      <Section title="How we build">
        <p>
          Sideplate is built local-first for Nigerian service: Naira pricing and a menu that
          works on a cheap phone over a weak connection. Payment by Paystack, transfer and USSD is
          planned next. The AI layer proposes, it never invents - every suggestion sits in
          front of a person who can accept or ignore it.
        </p>
      </Section>

      <Section title="What is live today">
        <p>
          Guest ordering, the kitchen display and the service dashboard are live and free to try.
          Orders, tables and staff sessions are stored in your own browser, so an order placed here
          appears on the kitchen display on the same device. No payment is taken.
        </p>
        <p>
          For anything commercial, or to talk through service in your restaurant, write to{" "}
          <a
            className="font-semibold text-forest underline decoration-tomato/40 underline-offset-2 hover:decoration-tomato"
            href={`mailto:${site.email}`}
          >
            {site.email}
          </a>
          .
        </p>
      </Section>

      <p>
        <Link
          href="/contact"
          className="font-semibold text-forest underline decoration-tomato/40 underline-offset-2 hover:decoration-tomato"
        >
          Contact the team
        </Link>{" "}
        - or{" "}
        <Link
          href="/products"
          className="font-semibold text-forest underline decoration-tomato/40 underline-offset-2 hover:decoration-tomato"
        >
          see what Sideplate includes
        </Link>
        .
      </p>
    </PageShell>
  );
}
