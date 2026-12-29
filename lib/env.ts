import "server-only";

// Sample tutors and simulated form submissions are for development and demos.
// A production build hides them unless it is explicitly opted in.
export const DEMO_MODE =
  process.env.NODE_ENV !== "production" ||
  process.env.VERCEL_ENV === "preview" ||
  process.env.SHOW_SAMPLE_TUTORS === "true";

/** How long personal data is kept, as shown in the consent notice. */
export const PRIVACY_RETENTION = process.env.PRIVACY_RETENTION?.trim() || undefined;

// People must be told the retention period, so the live site cannot open without one.
export const SUBMISSIONS_OPEN =
  DEMO_MODE || (process.env.ACCEPT_SUBMISSIONS === "true" && PRIVACY_RETENTION !== undefined);
