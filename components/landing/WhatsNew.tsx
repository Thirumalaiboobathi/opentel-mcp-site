import Link from "next/link";
import { CalendarClock, Sparkles } from "lucide-react";

import { PACKAGE } from "@/lib/constants";

export function WhatsNew() {
  return (
    <section
      id="whats-new"
      className="cv-auto mx-auto max-w-[1200px] px-4 py-12 sm:px-6 xl:px-8"
    >
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-brand/40 bg-brand/5 p-6 md:col-span-2">
          <p className="flex items-center gap-2 text-sm font-medium text-brand">
            <Sparkles className="size-4" aria-hidden="true" />
            What&apos;s new — v{PACKAGE.version} · ui {PACKAGE.uiVersion} · Python{" "}
            {PACKAGE.pypiVersion}
          </p>
          <h2 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
            Call-time integrity, gateway-ready
          </h2>
          <ul className="mt-4 max-w-[70ch] list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
            <li>Call-time integrity (with toolIntegrity enabled): pin status on every call, an unknown-tool event, pin age and a suspected rug pull event.</li>
            <li>Opt-in caller identity hash: salted and hashed, never the raw identity.</li>
            <li>Opt-in PII and suspicious-pattern detection: type and count only, never the matched text.</li>
            <li>A versioned pins file format.</li>
            <li>An agentgateway integration guide.</li>
            <li>Python {PACKAGE.pypiVersion} with the same call-time behavior.</li>
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">
            It detects, never blocks. Upgrade core and ui together.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link href="/changelog" className="text-brand hover:underline">
              Full changelog
            </Link>
            <Link href="/docs/agentgateway" className="text-brand hover:underline">
              agentgateway guide
            </Link>
          </div>
        </div>
        <div
          id="next"
          className="scroll-mt-20 rounded-xl border border-dashed border-border p-6"
        >
          <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <CalendarClock className="size-4" aria-hidden="true" />
            Next: v{PACKAGE.nextVersion} · planned
          </p>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
            <li>Pin hot reload</li>
            <li>Per-caller rate anomalies</li>
            <li>Classifier improvements</li>
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            Planned, not released. Scope may change.
          </p>
        </div>
      </div>
    </section>
  );
}
