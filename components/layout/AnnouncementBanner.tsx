"use client";

import Link from "next/link";
import { X } from "lucide-react";

import { BANNER_STORAGE_KEY } from "@/lib/banner";
import { PACKAGE } from "@/lib/constants";

function dismiss() {
  document.documentElement.setAttribute("data-banner-dismissed", "");
  try {
    localStorage.setItem(BANNER_STORAGE_KEY, "1");
  } catch {
    // Storage blocked: the banner stays hidden until the next full load.
  }
}

export function AnnouncementBanner() {
  return (
    <aside
      data-announcement
      aria-label="Announcement"
      className="border-b border-brand/30 bg-brand/10"
    >
      <div className="mx-auto flex max-w-[1200px] items-center gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
        <p className="flex-1 text-center text-sm text-foreground">
          <Link href="/#milestone" className="underline-offset-4 hover:underline">
            {PACKAGE.name} passed {PACKAGE.downloadsLabel}. Thank you.
          </Link>
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="rounded-md p-1.5 text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
