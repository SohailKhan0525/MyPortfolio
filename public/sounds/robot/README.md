# Robot voice assets

Original scripted synthetic speech for Zaheer’s portfolio. No person’s voice was cloned.

- Model: hexgrad/Kokoro-82M v1.0, Apache-2.0: https://huggingface.co/hexgrad/Kokoro-82M
- Official model card and voices: https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md
- Inference: kokoro-onnx 0.6.1 (MIT), https://github.com/thewh1teagle/kokoro-onnx
- Conversion: model-files-v1.1 release, kokoro-v1.0.onnx and voices-v1.0.bin.
- Voice blend: 70% bm_fable + 30% bm_lewis, British English. Generated offline at natural pitch, normalized to -18 LUFS, -2 dB true-peak limit. Mono MP3 64 kbps.
- Reproduction: scripts/generate-robot-voice.py MODEL_PATH VOICES_PATH, using Python, kokoro-onnx==0.6.1, soundfile==0.14.0 and FFmpeg.
- Only these small generated recordings are distributed. No model weights or inference library are shipped with the website. No speech API, microphone or visitor audio data is involved.

Current spoken line: “Hi! I'm Zaheer.”

Only hello-v2.mp3 is used. It is present in the server-rendered audio element with preload="auto", so downloading begins before hydration. Playback is attempted immediately in the hero, without a timer or playback button. If the browser blocks audible autoplay, an ordinary click or keypress in the hero retries it. There is no 50-second follow-up. Leaving the hero or hiding the tab stops speech; a started line is not replayed. Mute remains persisted. Old recordings are unused and retained only for cached deployments.
