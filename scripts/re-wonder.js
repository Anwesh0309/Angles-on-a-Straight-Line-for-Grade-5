import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ELEVENLABS_API_KEY = 'sk_0af55b573c54fe31387443150c45624fed865ccc914cd486';
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';

const filePath = path.join(__dirname, '../public/audio/wonder.mp3');

const payload = JSON.stringify({
  text: "Look at this straight line. One angle is one hundred and eighteen degrees, and the other angle is unknown. How can we find the missing angle x, without using a protractor?",
  model_id: 'eleven_multilingual_v2',
  voice_settings: {
    stability: 0.55,
    similarity_boost: 0.8
  }
});

const options = {
  hostname: 'api.elevenlabs.io',
  port: 443,
  path: `/v1/text-to-speech/${VOICE_ID}`,
  method: 'POST',
  headers: {
    'Accept': 'audio/mpeg',
    'xi-api-key': ELEVENLABS_API_KEY,
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(payload)
  }
};

console.log("Generating clear phonetic audio for Wonder phase...");

const req = https.request(options, (res) => {
  if (res.statusCode !== 200) {
    let errData = '';
    res.on('data', chunk => errData += chunk);
    res.on('end', () => {
      console.error(`❌ ElevenLabs API Error (${res.statusCode}): ${errData}`);
    });
    return;
  }

  const fileStream = fs.createWriteStream(filePath);
  res.pipe(fileStream);

  fileStream.on('finish', () => {
    fileStream.close();
    console.log("✅ Successfully updated wonder.mp3 with crystal-clear ElevenLabs pronunciation!");
  });
});

req.on('error', (err) => {
  console.error("❌ Request Failed:", err.message);
});

req.write(payload);
req.end();
