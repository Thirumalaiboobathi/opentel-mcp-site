// The only data behind the #milestone chart and table. Add a row to update.
// These are npm download milestones; PyPI is counted separately.
export const DOWNLOAD_MILESTONES = [
  { date: "2026-07-13", label: "Jul 13 (launch)", downloads: 0 },
  { date: "2026-08-04", label: "Aug 4", downloads: 1000 },
  { date: "2026-08-24", label: "Aug 24", downloads: 2000 },
  { date: "2026-10-12", label: "Oct 12", downloads: 4900 },
  { date: "2026-10-27", label: "Oct 27", downloads: 7000 },
  { date: "2026-11-04", label: "Nov 4", downloads: 11000 },
  { date: "2026-11-07", label: "Nov 7", downloads: 12000 },
  { date: "2026-11-12", label: "Nov 12", downloads: 15000 },
  // Plotted at mid-December; only the month is stated.
  { date: "2026-12-13", label: "Dec 2026", downloads: 25000 },
] as const;

// Shipped releases only, oldest first.
export const RELEASE_TIMELINE = [
  { when: "v0.1.0", title: "Silent-failure detection" },
  { when: "v0.4.0", title: "Deep failure fingerprinting" },
  { when: "v0.17.0", title: "Staleness detection" },
  { when: "Python 0.1.0", title: "Python support" },
  { when: "v0.18.0", title: "Security observability" },
  { when: "v0.19.0", title: "Call-time integrity" },
] as const;
