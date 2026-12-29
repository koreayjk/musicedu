import assert from "node:assert/strict";
import { test } from "node:test";
import { readWorks, validateTutorApplication } from "../lib/validation.ts";
import { playerFor } from "../lib/works.ts";

const YT = "https://www.youtube-nocookie.com/embed/abcdefghijk";

test("links from the supported services become players", () => {
  for (const url of [
    "https://www.youtube.com/watch?v=abcdefghijk&t=30s", "https://youtu.be/abcdefghijk?si=x",
    "https://m.youtube.com/shorts/abcdefghijk", "https://music.youtube.com/watch?v=abcdefghijk",
  ]) assert.equal(playerFor(url)?.embed, YT, url);
  assert.match(playerFor("https://soundcloud.com/artist/song-1?utm=x")!.embed, /soundcloud\.com%2Fartist%2Fsong-1&/);
  assert.equal(
    playerFor("https://open.spotify.com/intl-ko/track/0123456789abcdefABCDEF?si=x")?.embed,
    "https://open.spotify.com/embed/track/0123456789abcdefABCDEF",
  );
});

test("anything else is refused", () => {
  for (const url of [
    "", "abc", "javascript:alert(1)", "http://youtu.be/abcdefghijk", "https://evil.com/watch?v=abcdefghijk",
    "https://youtube.com.evil.com/watch?v=abcdefghijk", "https://www.youtube.com/@channel",
    "https://www.youtube.com/watch?v=\"onload=x", "https://soundcloud.com/artist", "https://open.spotify.com/artist/0123456789abcdefABCDEF",
  ]) assert.equal(playerFor(url), undefined, url);
});

test("tutor application: works are optional, but a started row must be complete", () => {
  const form = (o: Record<string, string>) => {
    const d = new FormData();
    for (const [k, v] of Object.entries(o)) d.set(k, v);
    return d;
  };
  const errors = (o: Record<string, string>) =>
    Object.keys(validateTutorApplication(form(o))).filter((k) => k.startsWith("work_"));
  assert.deepEqual(errors({ work_url_0: " ", work_title_0: "" }), []);
  assert.deepEqual(errors({ work_title_1: "곡" }), ["work_url_1"]);
  assert.deepEqual(errors({ work_url_0: "https://youtu.be/abcdefghijk" }), ["work_title_0"]);
  assert.equal(readWorks(form({ work_url_2: "https://youtu.be/abcdefghijk", work_title_2: "곡" })).length, 1);
});
