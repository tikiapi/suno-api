<p align="center"><a href="https://tikiapi.com/models/suno-v6"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.webp"><img src="assets/banner-light.webp" alt="Suno V6 API on TikiAPI: Two songs in one order" width="100%"></picture></a></p>

<h1 align="center">Suno V6 API</h1>

<p align="center"><b>Suno V6 costs $0.10 for 2 songs on TikiAPI.</b><br>Working examples in Python and Node.js: a song from one line, a song with your own words, and an instrumental for a video.</p>

<p align="center">
<a href="https://tikiapi.com/dashboard/keys"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/button-key-dark.webp"><img src="assets/button-key-light.webp" alt="Get an API key" width="188"></picture></a>
<a href="https://tikiapi.com/docs"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/button-docs-dark.webp"><img src="assets/button-docs-light.webp" alt="Read the docs" width="188"></picture></a>
</p>

## Price

| | One order | Songs in it | Length |
| --- | --- | --- | --- |
| **Suno V6** | **$0.10** | 2 | Up to 6 minutes each |

<p align="center"><a href="https://tikiapi.com/models/suno-v6"><img src="https://tikiapi.com/card/suno-v6.png" alt="Suno V6 price on TikiAPI right now" width="560"></a><br><sub>This card is drawn from the live catalog: it always shows today's price.</sub></p>

No subscription, and the balance never expires. $5 unlocks every model.

## Quick start

**1. Get a key.** [Create an account](https://tikiapi.com/login) and [make a key](https://tikiapi.com/dashboard/keys). A test key (`tk_test_…`) is free and returns sample results, so you can build everything before you spend anything.

**2. Run an example.**

```bash
git clone https://github.com/tikiapi/suno-api
cd suno-api
export TIKIAPI_KEY=tk_live_...

# Python 3.9 or newer
pip install -r requirements.txt
python examples/python/song.py

# or Node.js 18 or newer, nothing to install
node examples/node/song.mjs
```

Each example asks for the exact price first, places the order, waits for it and saves both songs next to you.

<details>
<summary><b>One request with plain cURL</b></summary>

```bash
# 1. Start the songs
curl https://api.tikiapi.com/v1/generations \
  -H "Authorization: Bearer $TIKIAPI_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "suno-v6",
    "prompt": "A cheerful song about a tiny beach bar at the end of the world, everybody knows everybody, sunset every evening"
  }'

# 2. Check them until "status" is "succeeded"
curl https://api.tikiapi.com/v1/generations/GENERATION_ID \
  -H "Authorization: Bearer $TIKIAPI_KEY"
```

</details>

## Examples

| Example | Code | One run |
| --- | --- | --- |
| **Song from an idea**<br>One line in, two songs with vocals out | [Python](examples/python/song.py) · [Node.js](examples/node/song.mjs) | $0.10 |
| **Your own lyrics**<br>Your words, your style | [Python](examples/python/own_lyrics.py) · [Node.js](examples/node/own_lyrics.mjs) | $0.10 |
| **Instrumental**<br>Music without vocals to put under a video | [Python](examples/python/instrumental.py) · [Node.js](examples/node/instrumental.mjs) | $0.10 |
| **Webhook**<br>A signed call to your server when an order is ready | [Python](examples/python/webhook.py) · [Node.js](examples/node/webhook.mjs) | Free |
| **Client**<br>Price, order, wait, save: one small file to copy into your project | [Python](examples/python/tikiapi.py) · [Node.js](examples/node/tikiapi.mjs) | |

**Your own lyrics**

```text
[Verse]
Street lights go out and the kettle is on
First cup is gone before the dawn

[Chorus]
Fresh cup, good day, we brew it your way
Fresh cup, good day, come by and stay
```

Style: `warm acoustic pop, female vocal, hand claps, ukulele`

## What you can send

| Field | Type | Required | Value |
| --- | --- | --- | --- |
| `model` | string | Yes | suno-v6 |
| `prompt` | string | Yes | What the song is about. Up to 4,000 characters; with `lyrics` or `duration`, the prompt and the style together take up to 1,000. |
| `lyrics` | string | No | The words to sing, exactly as written, up to 5,000 characters. Sections like `[Verse]` and `[Chorus]` help. Without it the model writes the words from the prompt. |
| `style` | string | No | Genre, mood, instruments and voice, for example `lo-fi hip hop, warm Rhodes, female vocal`. Up to 1,000 characters. |
| `instrumental` | boolean | No | `true` for no vocals. Not together with `lyrics`. |
| `duration` | integer | No | Length in seconds, 10 to 360. Without it the model picks the length. |

Model id: `suno-v6`. `POST /v1/generations/estimate` takes the same fields and answers with the price, without placing the order. The whole API is in the [OpenAPI file](https://tikiapi.com/openapi.json).

## Use it from Claude Code, Codex or Cursor

Connect the MCP server once and ask in plain words. You sign in in the browser, so there is no key to copy.

```bash
# Claude Code: then run /mcp and sign in
claude mcp add --transport http tikiapi https://mcp.tikiapi.com/mcp

# Codex
codex mcp add tikiapi --url https://mcp.tikiapi.com/mcp
codex mcp login tikiapi
```

Cursor: add this to `~/.cursor/mcp.json`.

```json
{ "mcpServers": { "tikiapi": { "url": "https://mcp.tikiapi.com/mcp" } } }
```

Then ask:

> Write a 60-second jingle for a beach bar with Suno. Show me the price first.

## Errors worth handling

Every error has the same shape: `{ "error": { "code", "message", "retryable", "request_id" } }`. Branch on `code`.

| Code | What to do |
| --- | --- |
| `insufficient_balance` | The balance doesn't cover the order. `top_up_url` in the error leads to the top-up page |
| `rate_limited`, `too_many_concurrent_jobs` | Wait for the seconds in `Retry-After`, or send `queue: true` to let the order wait its turn |
| `invalid_parameter` | `path` names the field and `hint` says what is expected |
| `content_refused`, `input_refused` | The model refused the prompt or a file. Change it before you send it again |
| `provider_busy`, `timed_out` | Send the order again in a few minutes |

[All error codes](https://tikiapi.com/docs/errors)

## Questions

**How many songs does one order give?**<br>
Two takes of the same idea for one price. The example code saves both.

**Do I pay by the minute?**<br>
No. An order has one price, whatever the length of the song.

**How do I get a jingle for a video?**<br>
Set `duration` to the length of the video and `instrumental` to `true` if a voice will speak over it.

## The same key works for

<p align="center">
<a href="https://github.com/tikiapi/seedance-2.6-api"><img src="assets/more/seedance-2.6-api.webp" alt="Seedance 2.6 API" width="132"></a>
<a href="https://github.com/tikiapi/wan-3.0-api"><img src="assets/more/wan-3.0-api.webp" alt="Wan 3.0 API" width="132"></a>
<a href="https://github.com/tikiapi/kling-4.5-api"><img src="assets/more/kling-4.5-api.webp" alt="Kling 4.5 API" width="132"></a>
<a href="https://github.com/tikiapi/nano-banana-3-api"><img src="assets/more/nano-banana-3-api.webp" alt="Nano Banana 3 API" width="132"></a>
<a href="https://github.com/tikiapi/gemini-omni-api"><img src="assets/more/gemini-omni-api.webp" alt="Gemini Omni 1.2 Flash API" width="132"></a>
<a href="https://github.com/tikiapi/magi-2-api"><img src="assets/more/magi-2-api.webp" alt="MAGI-2 API" width="132"></a>
<a href="https://github.com/tikiapi/happywan-api"><img src="assets/more/happywan-api.webp" alt="HappyWan API" width="132"></a>
<a href="https://github.com/tikiapi/muse-api"><img src="assets/more/muse-api.webp" alt="Muse Video 2 and Muse Image 2 API" width="132"></a>
<a href="https://github.com/tikiapi/gpt-image-api"><img src="assets/more/gpt-image-api.webp" alt="GPT Image 2.6 API" width="132"></a>
<a href="https://github.com/tikiapi/seedream-api"><img src="assets/more/seedream-api.webp" alt="Seedream 5.5 and 5.0 API" width="132"></a>
<a href="https://github.com/tikiapi/audio-api"><img src="assets/more/audio-api.webp" alt="Fish Audio, ElevenLabs and Whisper API" width="132"></a>
<a href="https://github.com/tikiapi/llm-api"><img src="assets/more/llm-api.webp" alt="Claude, GPT, Gemini, Kimi, GLM and Grok API" width="132"></a>
</p>

[All models and prices](https://tikiapi.com/models) · [Docs](https://tikiapi.com/docs) · [Skills for AI agents](https://github.com/tikiapi/skills) · [Status](https://status.tikiapi.com) · [support@tikiapi.com](mailto:support@tikiapi.com)

<sub>The code is under the [MIT licence](LICENSE). Suno V6 is made by Suno; the name belongs to its owner. TikiAPI is an independent service, not affiliated with Suno. The golden Tiki was drawn with Nano Banana 3 on TikiAPI.</sub>
