# Robot voice assets

Original scripted synthetic speech for Zaheer’s portfolio. No person’s voice was cloned.

- Model: hexgrad/Kokoro-82M v1.0, Apache-2.0: https://huggingface.co/hexgrad/Kokoro-82M
- Official model card and voices: https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md
- Inference: kokoro-onnx 0.6.1 (MIT), https://github.com/thewh1teagle/kokoro-onnx
- Conversion: model-files-v1.1 release, kokoro-v1.0.onnx and voices-v1.0.bin.
- Voice blend: 70% bm_fable + 30% bm_lewis, British English. Generated offline at natural pitch, normalized to -18 LUFS, -2 dB true-peak limit. Mono MP3 64 kbps.
- Reproduction: scripts/generate-robot-voice.py MODEL_PATH VOICES_PATH, using Python, kokoro-onnx==0.6.1, soundfile==0.14.0 and FFmpeg.
- Only these small generated recordings are distributed. No model weights or inference library are shipped with the website. No speech API, microphone or visitor audio data is involved.

Spoken lines:
1. Hi! I'm Zaheer.
2. Ha ha ha ha! Looks like you like my portfolio. And by the way... I'm A I! Ha ha ha ha!

The current recordings are hello-v2.mp3 and still-here-v2.mp3. The previous version is retained only for already-cached pages. The hero greeting starts automatically when the browser permits it, otherwise on an ordinary user gesture while the hero is visible. Scrolling out of the hero interrupts the greeting. The second line waits for 50 seconds of visible homepage time and the greeting to finish. Each cue plays once per homepage visit, with no replay or Hear me button. A persisted mute stops playback; hidden tabs and leaving the homepage stop it. The floating controls provide captions and a mute control during speech; a saved mute can be reversed with Unmute. Idle controls are hidden.
