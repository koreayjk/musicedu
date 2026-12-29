import type { StaticImageData } from "next/image";
import career from "@/public/photos/career.jpg";
import engineering from "@/public/photos/engineering.jpg";
import performance from "@/public/photos/performance.jpg";
import production from "@/public/photos/production.jpg";
import scoring from "@/public/photos/scoring.jpg";
import songwriting from "@/public/photos/songwriting.jpg";
import audition from "@/public/photos/news/audition.jpg";
import hall from "@/public/photos/news/hall.jpg";
import laptop from "@/public/photos/news/laptop.jpg";
import metronome from "@/public/photos/news/metronome.jpg";
import mics from "@/public/photos/news/mics.jpg";
import papers from "@/public/photos/news/papers.jpg";
import suitcase from "@/public/photos/news/suitcase.jpg";
import trumpet from "@/public/photos/news/trumpet.jpg";
import vinyl from "@/public/photos/news/vinyl.jpg";
import type { FieldId } from "./fields";
import type { PhotoId } from "./posts";

export const FIELD_PHOTOS: Record<FieldId, StaticImageData> = {
  performance, songwriting, scoring, production, engineering, career,
};

/** Library an operator can pick from for a post. */
export const POST_PHOTOS: Record<PhotoId, StaticImageData> = {
  audition, hall, laptop, metronome, mics, papers, suitcase, trumpet, vinyl,
  score: songwriting, pads: production,
};
