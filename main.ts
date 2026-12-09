import * as fs from "node:fs";
import * as path from "node:path";

// Scene-Locked: The Milo Animation Formula — Milo the Orange Cat and the
// Rain Lantern, 30 scenes, one locked cat, one locked lantern, one locked
// sound mix. The whole formula fits in 1000 characters so a stranger can
// run it without asking a question: character lock, sound lock, scene
// beats, workflow and settings, all fixed.
const FORMULA =
  "MILO FORMULA — 30 SCENES, ONE CAT, ONE LANTERN.\n" +
  "\n" +
  "CHARACTER LOCK (paste verbatim into every scene prompt): Milo, small orange tabby, cream chest, green eyes, torn left ear, red scarf; kitten proportions, soft cel shading.\n" +
  "\n" +
  "SOUND LOCK: rain on cobblestones (-18 dB), lantern hum 220 Hz, gentle piano in C major, no voiceover; same mix every scene.\n" +
  "\n" +
  "SCENES: 1-5 Milo finds the dark lantern on a rainy street. 6-10 lantern flickers awake, first glow. 11-15 Milo carries it through the market; puddles mirror the light. 16-20 storm peaks; lantern shelters a lost kitten. 21-25 rain eases; town windows light one by one. 26-30 lantern hung high; Milo asleep beneath its glow; final frame matches scene 1.\n" +
  "\n" +
  "WORKFLOW: lock character sheet, seed 7; keyframes 16:9; image-to-video 4 s/scene, slow push-in; teal-orange grade; mix sound lock; re-render any drift.\n" +
  "\n" +
  "SETTINGS: seed 7; palette #E8823A orange / #2B4A6F night blue; 24 fps; 4 s/scene; 120 s total.";

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), FORMULA + "\n", "utf8");
