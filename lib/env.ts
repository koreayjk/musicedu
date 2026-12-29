import "server-only";

// Sample tutors and simulated form submissions are for development and demos.
// A production build hides them unless it is explicitly opted in.
export const DEMO_MODE =
  process.env.NODE_ENV !== "production" ||
  process.env.VERCEL_ENV === "preview" ||
  process.env.SHOW_SAMPLE_TUTORS === "true";
