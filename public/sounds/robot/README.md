# Robot voice assets

Original scripted synthetic speech for Zaheer’s portfolio. No person’s voice was cloned.

- Model: hexgrad/Kokoro-82M v1.0, Apache-2.0: https://huggingface.co/hexgrad/Kokoro-82M
- Official model card and voices: https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md
- Inference: kokoro-onnx 0.6.1 (MIT), https://github.com/thewh1teagle/kokoro-onnx
- Conversion: model-files-v1.1 release, kokoro-v1.0.onnx and voices-v1.0.bin.
- Voice blend: 65% am_puck + 35% am_michael. Generated offline; pitch lowered 5%, tempo restored, normalized to -18 LUFS, -2 dB true-peak limit. Mono MP3 64 kbps.
- Reproduction: scripts/generate-robot-voice.py MODEL_PATH VOICES_PATH, using Python, kokoro-onnx==0.6.1, soundfile==0.14.0 and FFmpeg.
- Only these small generated recordings are distributed. No model weights or inference library are shipped with the website. No speech API, microphone or visitor audio data is involved.

Spoken lines:
1. Hi! I'm Zaheer.
2. Heh heh heh! Looks like you like my portfolio. And by the way... I'm A I! Heh heh!

Audio starts automatically only when the browser permits it, otherwise on a user gesture. The second line waits for 50 seconds of visible homepage time and the greeting to finish. Each cue plays once per homepage visit, unless explicitly replayed. A persisted mute stops playback; hidden tabs and leaving the homepage stop it. The floating controls provide captions during speech and manual replay.
