import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { liveProducts, plannedFeatures } from "@/lib/products";
import { site } from "@/lib/site";
import { PageShell, Section, Bullets } from "@/components/marketing/page-shell";

export const metadata = pageMetadata({
  title: "Company Verification",
  description:
    "Official company information for Sideplate: name, website, business email, location, products and current development stage.",
  path: "/verify",
});

const linkClass =
  "font-semibold text-forest underline decoration-tomato/40 underline-offset-2 hover:decoration-tomato";

const details: { label: string; value: string; href?: string }[] = [
  { label: "Company name", value: site.company },
  ...(site.registrationNumber
    ? [{ label: "Registration number", value: site.registrationNumber }]
    : []),
  { label: "Product", value: `${site.name}, QR ordering and table service for restaurants` },
  { label: "Official website", value: site.url, href: site.url },
  { label: "Business email", value: site.email, href: `mailto:${site.email}` },
  { label: "Location", value: site.location },
  { label: "Development stage", value: "Live to use in the browser. Connected restaurant service is planned." },
  { label: "Price", value: "Free to try" },
];

export default function VerifyPage() {
  return (
    <PageShell
      eyebrow="Company Verification"
      title="Official Sideplate company information."
      intro="Use this page to confirm who Sideplate is, how to reach us, what the product does and which parts of it are live today."
      meta={`Last updated ${site.lastUpdated}`}
    >
      <Section title="Company details">
        <dl className="grid gap-3 sm:grid-cols-2">
          {details.map((item) => (
            <div key={item.label} className="rounded-[20px] bg-[#f2f2f2] p-4">
              <dt className="text-[9.5px] font-semibold uppercase tracking-[0.08em] text-muted/70">
                {item.label}
              </dt>
              <dd className="mt-1 break-words text-[12.5px] font-semibold text-forest">
                {item.href ? (
                  <a href={item.href} className="hover:text-tomato">
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="What Sideplate does">
        <p>{site.description}</p>
        <p>
          It is used in a web browser at{" "}
          <a className={linkClass} href={site.url}>
            {site.url}
          </a>
          , with nothing to install. Orders, tables and menu changes are kept in the browser they
          were made in, so you can{" "}
          <Link href="/order/table-12" className={linkClass}>
            place an order at table 12
          </Link>{" "}
          and follow it to the kitchen display on the same device.
        </p>
      </Section>

      <Section title="Live today">
        <Bullets items={liveProducts.map((product) => `${product.name}: ${product.copy}`)} />
      </Section>

      <Section title="Planned, not yet available">
        <Bullets items={plannedFeatures} />
      </Section>

      <Section title="How to confirm you are dealing with Sideplate">
        <Bullets
          items={[
            `The official website is ${site.url}. The address without www redirects to it.`,
            `The official business email is ${site.email}, on the same domain as the website.`,
            "To check a message or an offer that uses our name, write to that address and ask us to confirm it.",
          ]}
        />
      </Section>

      <p>
        <Link href="/about" className={linkClass}>
          Read about Sideplate
        </Link>
        ,{" "}
        <Link href="/products" className={linkClass}>
          see the products
        </Link>{" "}
        or{" "}
        <Link href="/contact" className={linkClass}>
          contact us
        </Link>
        .
      </p>
    </PageShell>
  );
}
