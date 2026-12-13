import Link from "next/link";

import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { CopyButton } from "@/components/landing/CopyButton";
import { CountUp } from "@/components/landing/CountUp";
import { GrowthChart } from "@/components/landing/GrowthChart";
import { Button } from "@/components/ui/button";
import { PACKAGE } from "@/lib/constants";
import { DOWNLOAD_MILESTONES, RELEASE_TIMELINE } from "@/lib/milestones";

const INSTALL_COMMANDS = [
  `npm install ${PACKAGE.name}`,
  `pip install ${PACKAGE.name}`,
] as const;

export function Milestone() {
  return (
    <section
      id="milestone"
      aria-labelledby="milestone-heading"
      className="scroll-mt-20 border-y border-border bg-surface"
    >
      <div className="mx-auto max-w-[960px] px-4 py-20 sm:px-6 sm:py-28 xl:px-8">
        <h2 id="milestone-heading" className="text-center">
          <span className="mx-auto flex size-72 flex-col items-center justify-center rounded-full border border-brand/40 ring-1 ring-brand/20 ring-offset-[10px] ring-offset-surface sm:size-96">
            <span className="font-mono text-5xl font-semibold tracking-tight text-brand sm:text-7xl">
              <CountUp value={PACKAGE.downloadsCount} />
            </span>
            <span className="mt-3 text-base text-muted-foreground sm:text-lg">
              npm downloads
            </span>
          </span>
        </h2>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          PyPI downloads are counted separately.
        </p>

        <div className="mt-16">
          <GrowthChart />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2">
          <table className="h-fit w-full text-sm">
            <caption className="mb-4 text-left text-sm font-medium text-foreground">
              The same milestones as a table
            </caption>
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th scope="col" className="py-2 text-left font-medium">
                  Date (2026)
                </th>
                <th scope="col" className="py-2 text-right font-medium">
                  npm downloads
                </th>
              </tr>
            </thead>
            <tbody>
              {DOWNLOAD_MILESTONES.map((m) => (
                <tr key={m.date} className="border-b border-border">
                  <th scope="row" className="py-2 text-left font-normal text-muted-foreground">
                    {m.label}
                  </th>
                  <td className="py-2 text-right font-mono tabular-nums text-foreground">
                    {m.downloads.toLocaleString("en-US")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div>
            <h3 className="text-sm font-medium text-foreground">How it got here</h3>
            <ol className="mt-4 border-l border-brand/40">
              {RELEASE_TIMELINE.map((release) => (
                <li key={release.when} className="relative pb-6 pl-5 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[4.5px] size-2 rounded-full bg-brand"
                  />
                  <p className="text-sm text-foreground">{release.title}</p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {release.when}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-2xl text-center">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">
            Thank you
          </h3>
          <p className="mt-3 text-muted-foreground">
            To everyone who tried {PACKAGE.name}, filed an issue, or gave
            feedback on Reddit and at meetups: you made it better.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
          {INSTALL_COMMANDS.map((command) => (
            <div
              key={command}
              className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3 font-mono text-sm"
            >
              <code className="overflow-x-auto text-foreground">{command}</code>
              <CopyButton value={command} />
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button variant="outline" asChild>
            <a href={PACKAGE.github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon className="size-4" aria-hidden="true" />
              Star on GitHub
            </a>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/changelog">Changelog</Link>
          </Button>
          <Button variant="outline" asChild>
            <a href="#next">v{PACKAGE.nextVersion} plan</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
