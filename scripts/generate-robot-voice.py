"""Offline generation only. pip install kokoro-onnx==0.6.1 soundfile==0.14.0.
Pass the official Kokoro ONNX and voices files as arguments. No model ships to visitors.
"""
import sys, subprocess, tempfile
from pathlib import Path
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

root = Path(__file__).resolve().parents[1]
model = Kokoro(sys.argv[1], sys.argv[2])
voice = .7 * model.get_voice_style('bm_fable') + .3 * model.get_voice_style('bm_lewis')
lines = {
 'hello': [("Hi! I'm Zaheer.", 1.0, .2)],
 'still-here': [("Ha ha ha ha!", 1.12, .35), ("Looks like you like my portfolio.", 1.0, .45), ("And by the way... I'm A I!", 1.03, .25), ("Ha ha ha ha!", 1.12, .1)],
}
for name, parts in lines.items():
 chunks=[]
 for text, speed, pause in parts:
  samples, rate = model.create(text, voice=voice, speed=speed, lang='en-gb')
  chunks += [samples, np.zeros(int(rate*pause), dtype=np.float32)]
 with tempfile.NamedTemporaryFile(suffix='.wav') as raw:
  sf.write(raw.name,np.concatenate(chunks),rate)
  output=root/'public'/'sounds'/'robot'/f'{name}-v2.mp3'
  subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',raw.name,'-af','loudnorm=I=-18:TP=-2:LRA=7','-codec:a','libmp3lame','-b:a','64k',str(output)],check=True)
  print(output.name,output.stat().st_size)
