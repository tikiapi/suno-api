// Instrumental: music without vocals to put under a video.

import { make } from "./tikiapi.mjs";

await make("instrumental", {
  model: "suno-v6",
  prompt: "Slow summer evening by the sea",
  style: "lo-fi hip hop, warm Rhodes, vinyl crackle, soft drums",
  instrumental: true,
  duration: 60,
});
