// Your own lyrics: your words, your style.

import { make } from "./tikiapi.mjs";

await make("own_lyrics", {
  model: "suno-v6",
  prompt: "A morning jingle for a coffee cart",
  lyrics: "[Verse]\nStreet lights go out and the kettle is on\nFirst cup is gone before the dawn\n\n[Chorus]\nFresh cup, good day, we brew it your way\nFresh cup, good day, come by and stay",
  style: "warm acoustic pop, female vocal, hand claps, ukulele",
});
