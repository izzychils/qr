import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { PageShell, Section, Bullets } from "@/components/marketing/page-shell";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  path: "/privacy",
  description: `How ${site.name} handles table sessions, orders and account details. Everything stays in your own browser.`,
});

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Privacy / what happens to your data"
      title="Your table, your browser, your data."
      intro={`${site.name} runs in your browser, with no analytics service and no payment processor connected. This page explains exactly what that means.`}
      meta={`Last updated ${site.lastUpdated}`}
    >
      <Section title="Who we are">
        <p>
          {site.name} is based in {site.location}. For any privacy question, or to ask that something be removed, write to{" "}
          <a
            className="font-semibold text-forest underline decoration-tomato/40 underline-offset-2 hover:decoration-tomato"
            href={`mailto:${site.email}`}
          >
            {site.email}
          </a>
          .
        </p>
      </Section>

      <Section title="What we store">
        <p>
          Orders, table sessions, menu edits and staff sign-in state are kept in your browser's
          local storage on the device you used. Guest names typed at checkout stay on that device
          too.
        </p>
        <p>
          Nothing is sent to a {site.name} server. There is no account database to look up and
          {" "}{site.name} sends no email.
        </p>
      </Section>

      <Section title="What we do not collect">
        <Bullets
          items={[
            "No analytics, advertising identifiers or tracking pixels.",
            "No card details. We never ask for a payment method and never charge one.",
            "No passwords are stored. Only the signed-in profile is kept, in your browser.",
            "No uploaded files are transmitted or stored.",
            "No location data. The table code is read, not your GPS.",
          ]}
        />
      </Section>

      <Section title="Cookies and local storage">
        <p>
          {site.name} uses browser storage rather than tracking cookies. Clearing site data for
          this address removes your orders, table sessions and profile from the device.
        </p>
      </Section>

      <Section title="When restaurants use Sideplate for real service">
        <p>
          A restaurant using {site.name} for its own service will process guest orders and payments
          on its own behalf, with payments handled by its provider. Before that opens, this page
          will state what is stored on the server, why it is needed, how
          long it is kept and how a guest can request deletion.
        </p>
        <p>
          Restaurants remain responsible for the guest data they collect under applicable data
          protection law; {site.company} provides the tooling.
        </p>
      </Section>

      <Section title="Your choices">
        <p>
          Clear the site data for this address in your browser settings to remove everything the
          site stored. To make a request about information you sent us by email, use the contact
          address above and we will respond within two working days.
        </p>
      </Section>
    </PageShell>
  );
}
