# Japanese practice voices

The voices are AI-generated speech, not human recordings or Duolingo voices.

## Listen & speak and kana: Kokoro

- Model: [Kokoro-82M v1.0](https://huggingface.co/hexgrad/Kokoro-82M), Apache-2.0.
- Voice: `jf_alpha`, selected from the [official voice inventory](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md).
- Generator: [Kokoro 0.9.4](https://github.com/hexgrad/kokoro), with [Misaki 0.9.4](https://github.com/hexgrad/misaki) Japanese phonemization and UniDic 3.1.0.
- Audio: mono MP3, 24 kHz, 48 kbit/s. Generated locally from the site's practice text. No model weights, original textbooks, or third-party audio recordings are distributed.

`scripts/pronunciation.json` sets isolated kana sounds explicitly so は/へ are taught as ha/he, and aligns selected ambiguous words and counters with the displayed lesson readings. Hiragana and katakana share the matching clips. Synthetic speech can still have accent or rhythm imperfections; linked native-speaker lessons remain useful. This is not a pronunciation scoring service.

Visitors do not need Python, an API key, or a paid voice account. Files load on demand after a tap. Grammar lessons and Everyday conversations use the separate recording map described below. They keep each line’s named voice regardless of the Listen & speak preference and show a retry message if audio cannot load. Listen & speak continues to offer explicit device voices and automatic device fallback. A local Japanese device voice is needed for dependable offline speech in Listen & speak; grammar and conversation audio require internet. The service worker does not download or cache the audio library.

The voice picker lists Natural Japanese, plus Japanese Kyoko and Eddy voices when installed on the device. Other device voices are omitted from the picker; an available Japanese voice remains the automatic fallback on devices without Kyoko or Eddy. Playback speeds are 0.25×, 0.75×, 1×, 1.4× and 2×. Changing speed updates an active clip immediately while preserving pitch. Device speech restarts the phrase at the new rate; its precise pacing depends on the operating system's speech engine.

## Grammar lessons and Everyday conversations: Koichi Yashiro

- Provider: [ElevenLabs](https://elevenlabs.io).
- Voice: Koichi Yashiro – Deep Cinematic Voice, selected from the user’s Voice Library. No voice was cloned from the uploaded sample.
- Model: Eleven v4. Generated from the site’s original Japanese text on October 7–8, 2026.
- Coverage: 29 unique Koichi recordings cover all 10 grammar examples and 20 of the 30 conversation lines (one sentence is shared). The remaining 10 conversation lines use their existing Natural Japanese (Kokoro `jf_alpha`) recordings, listed explicitly in `fallbackClips`. The user approved this partial rollout while ElevenLabs free-tier access is restricted.
- Files: `dist/audio/elevenlabs-koichi/`; sentence mapping: `dist/learning-audio-manifest.js`. These assets are separate from the Kokoro manifest and recordings.
- Attribution: Koichi playback controls display an audio title, “AI voice: Koichi Yashiro · elevenlabs.io”, with a link to ElevenLabs. The 10 retained Kokoro lines are labeled Natural Japanese instead.
- Usage: generated with the ElevenLabs **Free plan**, which permits non-commercial publication with attribution. These recordings are **not Apache-2.0 licensed** and are not cleared for commercial use. See the [official publishing guidance](https://help.elevenlabs.io/hc/en-us/articles/13313564601361-Can-I-publish-the-content-I-generate-on-the-platform). A later subscription does not retroactively grant a commercial license to Free-plan output; regenerate with appropriate rights before commercial use.

Visitors play these static files without an ElevenLabs account or API key. Playback speed uses the same pitch-preserving player as other lessons. The manifest chooses Koichi where a recording is available and explicitly names the 10 Kokoro recordings retained for this rollout. A playback failure reports a retry message for that line’s selected voice; it does not switch to a device voice or silently substitute another recording. No new text is generated or transmitted when a visitor presses Listen.

## Regenerate Kokoro audio

Use Python 3.12 in a separate virtual environment. Install `scripts/voice-requirements.txt`, then run `python -m unidic download` and `python scripts/generate-audio.py`. Set `HF_HOME` to reuse an existing model cache. The generator verifies model and voice hashes. Model and dictionary downloads are only needed during asset preparation. `--only-corrections` retains already-generated ordinary clips while rebuilding explicit pronunciation corrections.

The legacy `python scripts/generate-audio.py --learning-only` command adds Kokoro grammar and conversation clips to the main manifest; it does not regenerate or replace the active ElevenLabs learning manifest. It preserves existing clips and manifest entries. Ambiguous dialogue readings (including 私, 日本語, 何 and 五分) have explicit pronunciation overrides matching the displayed kana.

Generated audio is in `dist/audio/`; `dist/audio-manifest.js` maps lesson text to files. The generation report is in ignored `.sites-runtime/audio-generation.json`. Run `node --test tests/audio.test.cjs` after generation.
