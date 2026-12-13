import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PACKAGE } from "@/lib/constants";

const ITEMS = [
  {
    title: "Call-time integrity",
    description:
      "With toolIntegrity enabled, every tool call carries its pin status. Adds an unknown-tool event, pin age on mismatches, and a suspected rug pull event.",
  },
  {
    title: "Caller identity hash",
    description:
      "Opt-in. A salted hash on sensitive-call audit events, never the raw identity.",
  },
  {
    title: "PII and suspicious patterns",
    description:
      "Opt-in, report-only detection. Records type and count only, never the matched text.",
  },
  {
    title: "Pins file format",
    description:
      "A versioned JSON file of the tool definitions you reviewed, readable by other tools too.",
  },
  {
    title: "agentgateway guide",
    description:
      "How gateway traces and server spans fit together, with unverified behavior marked.",
    href: "/docs/agentgateway",
  },
  {
    title: `Python ${PACKAGE.pythonVersion}`,
    description: "The same call-time behavior for Python MCP servers.",
  },
] as const;

export function WhatsNew() {
  return (
    <section
      id="whats-new"
      aria-labelledby="whats-new-heading"
      className="mx-auto w-full max-w-[1200px] px-4 py-20 sm:px-6 xl:px-8"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="whats-new-heading"
          className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          What&apos;s new in v{PACKAGE.version}
        </h2>
        <p className="mt-4 text-muted-foreground">
          It detects, never blocks. npm {PACKAGE.version}, ui{" "}
          {PACKAGE.uiVersion}, PyPI {PACKAGE.pythonVersion}. Upgrade core and ui
          together.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <CardTitle>
                <h3>{item.title}</h3>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {item.description}
              </p>
              {"href" in item ? (
                <Link
                  href={item.href}
                  className="mt-3 inline-block text-sm text-brand hover:underline"
                >
                  Read the guide
                </Link>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>

      <div
        id="next"
        className="mt-4 flex scroll-mt-20 flex-col gap-3 rounded-xl border border-dashed border-border px-6 py-5 sm:flex-row sm:items-center"
      >
        <h3 className="flex items-center gap-2 text-sm font-medium text-foreground">
          Next: v{PACKAGE.nextVersion}
          <Badge variant="outline">planned</Badge>
        </h3>
        <p className="text-sm text-muted-foreground">
          Pin hot reload, per-caller rate anomalies, classifier improvements.
        </p>
      </div>
    </section>
  );
}
