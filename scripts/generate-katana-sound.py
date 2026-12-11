"""Original procedural blade swish + metallic ring. No sampled/licensed audio."""
import math, random, wave, struct
from pathlib import Path
random.seed(52)
rate=24000
samples=[]
low=0.0
for i in range(int(rate*.95)):
 t=i/rate
 noise=random.uniform(-1,1)
 low=.82*low+.18*noise
 high=noise-low
 # Wind rises into the visual cut, followed by a short, bright steel resonance.
 whoosh=high * math.exp(-((t-.25)/.12)**2)*.24
 hit=max(0,t-.28)
 ring=(math.sin(2*math.pi*1880*hit)+.45*math.sin(2*math.pi*3110*hit)+.18*math.sin(2*math.pi*4730*hit))*math.exp(-hit*10)*.12 if t>=.28 else 0
 fade=min(1,t/.025)*min(1,(.95-t)/.08)
 samples.append((whoosh+ring)*fade)
root=Path(__file__).resolve().parents[1]
out=root/'public/sounds/katana.wav'
with wave.open(str(out),'wb') as w:
 w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate)
 w.writeframes(b''.join(struct.pack('<h',round(max(-1,min(1,s))*32767)) for s in samples))
print('katana.wav:',len(samples)/rate,'seconds; peak',round(max(map(abs,samples)),3))
