import type { StaticImageData } from "next/image";
import vocal from "@/public/photos/tiles/vocal.jpg";
import mics from "@/public/photos/tiles/mics.jpg";
import piano from "@/public/photos/tiles/piano.jpg";
import guitar from "@/public/photos/tiles/guitar.jpg";
import bass from "@/public/photos/tiles/bass.jpg";
import drums from "@/public/photos/tiles/drums.jpg";
import sax from "@/public/photos/tiles/sax.jpg";
import trumpet from "@/public/photos/tiles/trumpet.jpg";
import violin from "@/public/photos/tiles/violin.jpg";
import score from "@/public/photos/tiles/score.jpg";
import metronome from "@/public/photos/tiles/metronome.jpg";
import strings from "@/public/photos/tiles/strings.jpg";
import laptop from "@/public/photos/tiles/laptop.jpg";
import pads from "@/public/photos/tiles/pads.jpg";
import headphones from "@/public/photos/tiles/headphones.jpg";
import mixer from "@/public/photos/tiles/mixer.jpg";
import vinyl from "@/public/photos/tiles/vinyl.jpg";
import classroom from "@/public/photos/tiles/classroom.jpg";
import stage from "@/public/photos/tiles/stage.jpg";
import hero from "@/public/photos/hero.jpg";
import practiceRoom from "@/public/photos/practice-room.jpg";
import { FIELD_PHOTOS, POST_PHOTOS } from "./photos";
import type { TileId } from "./tutor-photo";

/** Portrait crops for tutor cards. */
export const TILES: Record<TileId, StaticImageData> = {
  vocal, mics, piano, guitar, bass, drums, sax, trumpet, violin, score,
  metronome, strings, laptop, pads, headphones, mixer, vinyl, classroom, stage,
};

/** The wide photo each tile was cut from, for the top of the profile, and the height (%) the instrument sits at. */
export const BANDS: Record<TileId, { photo: StaticImageData; y: number }> = {
  vocal: { photo: FIELD_PHOTOS.performance, y: 8 },
  mics: { photo: POST_PHOTOS.mics, y: 28 },
  piano: { photo: practiceRoom, y: 48 },
  guitar: { photo: POST_PHOTOS.laptop, y: 62 },
  bass: { photo: hero, y: 55 },
  drums: { photo: hero, y: 68 },
  sax: { photo: hero, y: 85 },
  trumpet: { photo: POST_PHOTOS.trumpet, y: 66 },
  violin: { photo: POST_PHOTOS.hall, y: 72 },
  score: { photo: FIELD_PHOTOS.songwriting, y: 30 },
  metronome: { photo: POST_PHOTOS.metronome, y: 45 },
  strings: { photo: FIELD_PHOTOS.scoring, y: 75 },
  laptop: { photo: POST_PHOTOS.laptop, y: 62 },
  pads: { photo: FIELD_PHOTOS.production, y: 45 },
  headphones: { photo: FIELD_PHOTOS.production, y: 45 },
  mixer: { photo: FIELD_PHOTOS.engineering, y: 60 },
  vinyl: { photo: POST_PHOTOS.vinyl, y: 50 },
  classroom: { photo: FIELD_PHOTOS.career, y: 58 },
  stage: { photo: POST_PHOTOS.audition, y: 62 },
};
