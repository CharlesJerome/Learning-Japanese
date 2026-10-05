# Japanese practice voice

The default voice is AI-generated speech, not a human recording or a Duolingo voice.

- Model: [Kokoro-82M v1.0](https://huggingface.co/hexgrad/Kokoro-82M), Apache-2.0.
- Voice: `jf_alpha`, selected from the [official voice inventory](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md).
- Generator: [Kokoro 0.9.4](https://github.com/hexgrad/kokoro), with [Misaki 0.9.4](https://github.com/hexgrad/misaki) Japanese phonemization and UniDic 3.1.0.
- Audio: mono MP3, 24 kHz, 48 kbit/s. Generated locally from the site's practice text. No model weights, original textbooks, or third-party audio recordings are distributed.

`scripts/pronunciation.json` sets isolated kana sounds explicitly so は/へ are taught as ha/he, and aligns selected ambiguous words and counters with the displayed lesson readings. Hiragana and katakana share the matching clips. Synthetic speech can still have accent or rhythm imperfections; linked native-speaker lessons remain useful. This is not a pronunciation scoring service.

Visitors do not need Python, an API key, or a paid voice account. Files load on demand after a tap. Grammar lessons and Everyday conversations always use Natural Japanese clips, covering all 10 grammar examples and 30 dialogue lines. They keep this voice regardless of the Listen & speak preference and show a retry message if audio cannot load. Listen & speak continues to offer explicit device voices and automatic device fallback. A local Japanese device voice is needed for dependable offline speech in Listen & speak; grammar and conversation audio require internet. The service worker does not download or cache the audio library.

The voice picker lists Natural Japanese, plus Japanese Kyoko and Eddy voices when installed on the device. Other device voices are omitted from the picker; an available Japanese voice remains the automatic fallback on devices without Kyoko or Eddy. Playback speeds are 0.25×, 0.75×, 1×, 1.4× and 2×. Changing speed updates an active clip immediately while preserving pitch. Device speech restarts the phrase at the new rate; its precise pacing depends on the operating system's speech engine.

## Regenerate

Use Python 3.12 in a separate virtual environment. Install `scripts/voice-requirements.txt`, then run `python -m unidic download` and `python scripts/generate-audio.py`. Set `HF_HOME` to reuse an existing model cache. The generator verifies model and voice hashes. Model and dictionary downloads are only needed during asset preparation. `--only-corrections` retains already-generated ordinary clips while rebuilding explicit pronunciation corrections.

Use `python scripts/generate-audio.py --learning-only` to add missing grammar and conversation clips while preserving existing clips and manifest entries. Ambiguous dialogue readings (including 私, 日本語, 何 and 五分) have explicit pronunciation overrides matching the displayed kana.

Generated audio is in `dist/audio/`; `dist/audio-manifest.js` maps lesson text to files. The generation report is in ignored `.sites-runtime/audio-generation.json`. Run `node --test tests/audio.test.cjs` after generation.
