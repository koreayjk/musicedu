import type { StaticImageData } from "next/image";
import career from "@/public/photos/career.jpg";
import engineering from "@/public/photos/engineering.jpg";
import performance from "@/public/photos/performance.jpg";
import production from "@/public/photos/production.jpg";
import scoring from "@/public/photos/scoring.jpg";
import songwriting from "@/public/photos/songwriting.jpg";
import type { FieldId } from "./fields";

export const FIELD_PHOTOS: Record<FieldId, StaticImageData> = {
  performance, songwriting, scoring, production, engineering, career,
};
