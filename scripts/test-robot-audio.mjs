// Verify the shipped assets decode and have useful, bounded durations.
import { execFileSync } from 'node:child_process';
import { strict as assert } from 'node:assert';
for (const [name, min, max] of [['hello', 1, 4], ['still-here', 4, 15]]) {
 const path = new URL(`../public/sounds/robot/${name}-v2.mp3`, import.meta.url).pathname;
 const info = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration,size', '-of', 'json', path], {encoding:'utf8'})).format;
 assert(Number(info.duration) >= min && Number(info.duration) <= max, `${name}: duration`);
 assert(Number(info.size) < 150000, `${name}: delivery budget`);
 execFileSync('ffmpeg', ['-v','error','-i',path,'-f','null','-']);
 console.log(`${name}: decodes, ${info.duration}s, ${info.size} bytes`);
}
