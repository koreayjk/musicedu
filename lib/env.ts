import "server-only";

// Sample tutors and simulated form submissions are for development and demos.
// A production build hides them unless it is explicitly opted in.
export const DEMO_MODE =
  process.env.NODE_ENV !== "production" ||
  process.env.VERCEL_ENV === "preview" ||
  process.env.SHOW_SAMPLE_TUTORS === "true";

/** How long personal data is kept, as shown in the consent notice. */
export const PRIVACY_RETENTION = process.env.PRIVACY_RETENTION?.trim() || undefined;

/**
 * save:     store what people submit. People must be told the retention period,
 *           so a deployed site cannot save without one.
 * simulate: walk through the forms without storing or uploading anything (shared demos).
 * closed:   refuse.
 */
export const SUBMISSIONS: "save" | "simulate" | "closed" =
  process.env.NODE_ENV !== "production" ||
  (process.env.ACCEPT_SUBMISSIONS === "true" && PRIVACY_RETENTION !== undefined)
    ? "save"
    : DEMO_MODE
      ? "simulate"
      : "closed";
