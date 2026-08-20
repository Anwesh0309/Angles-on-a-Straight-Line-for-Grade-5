import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ELEVENLABS_API_KEY = 'sk_0af55b573c54fe31387443150c45624fed865ccc914cd486';
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';

const AUDIO_DIR = path.join(__dirname, '../public/audio');

if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

// 1. Module Phase Narration Texts
const PHASE_AUDIO_ITEMS = [
  {
    key: 'intro',
    text: "Welcome to Angles on a Straight Line! Join Robo on an adventure to find missing angles that add up to 180 degrees through stories, simulations, and practice challenges!"
  },
  {
    key: 'wonder',
    text: "Look at this straight line. One angle is one hundred and eighteen degrees, and the other angle is unknown. How can we find the missing angle x, without using a protractor?"
  },
  {
    key: 'story_1',
    text: "Meet Robo and Ethan! Today, Ethan is building a skate ramp. Notice how the straight baseline of the ground forms a 180 degree angle."
  },
  {
    key: 'story_2',
    text: "Whenever a straight line is divided into two or more angles, the sum of all angles on that line is always equal to 180 degrees!"
  },
  {
    key: 'story_3',
    text: "Let me show you how to calculate it! If one angle is 120 degrees, subtract 120 from 180 degrees. The unknown angle x is equal to 60 degrees."
  },
  {
    key: 'story_4',
    text: "Awesome work! Now that you know the golden rule that angles on a straight line add up to 180 degrees, let's try some interactive simulations!"
  },
  {
    key: 'simulate_intro',
    text: "Welcome to the Angle Simulation Lab! Select a station to experiment with baseline angles, protractors, and multi-segment lines."
  },
  {
    key: 'station_1',
    text: "In Station 1, drag the slider to adjust the angle. Notice how the two angles always add up to 180 degrees."
  },
  {
    key: 'station_2',
    text: "In Station 2, use the protractor overlay to measure and verify angles on a straight line."
  },
  {
    key: 'station_3',
    text: "In Station 3, test multi-angle straight lines. All adjacent angles on the straight baseline equal 180 degrees."
  },
  {
    key: 'practice_intro',
    text: "Choose a world to test your knowledge! Earn stars, collect XP, and complete all 10 worlds."
  },
  {
    key: 'reflect_intro',
    text: "Fantastic work! You have completed the angle challenge. Reflect on what you learned today!"
  },
  {
    key: 'correct',
    text: "Correct! Excellent work!"
  },
  {
    key: 'incorrect',
    text: "Not quite! Let's check the calculation together."
  }
];

// 2. Worlds Data definition for 10 Worlds
const WORLDS = [
  { id: 0, name: 'Ramp Rally', noun: 'skate ramp', character: 'Ethan' },
  { id: 1, name: 'Kite Corner', noun: 'kite string angle', character: 'Maya' },
  { id: 2, name: 'Robo Lab', noun: 'robot arm joint', character: 'Oliver' },
  { id: 3, name: 'Bridge Builders', noun: 'bridge support beam', character: 'Sophia' },
  { id: 4, name: 'Rocket Bay', noun: 'rocket fin angle', character: 'Chloe' },
  { id: 5, name: 'Signpost Junction', noun: 'road sign post', character: 'Noah' },
  { id: 6, name: 'Seesaw Park', noun: 'seesaw plank tilt', character: 'Liam' },
  { id: 7, name: 'Ladder Lane', noun: 'fire ladder incline', character: 'Ava' },
  { id: 8, name: 'Fence Farm', noun: 'fence crossbar angle', character: 'Lucas' },
  { id: 9, name: 'Compass Castle', noun: 'compass needle heading', character: 'Emma' }
];

// Generate 10 questions per world
const WORLD_AUDIO_ITEMS = [];
for (let worldId = 0; worldId < 10; worldId++) {
  const world = WORLDS[worldId];
  for (let qIndex = 0; qIndex < 10; qIndex++) {
    const isThreeAngle = (qIndex % 3 === 2);
    let speechText = '';
    if (!isThreeAngle) {
      const knownA = 30 + ((worldId * 17 + qIndex * 23) % 115);
      speechText = `${world.character} is measuring a ${world.noun} on a straight line. If one angle is ${knownA} degrees, what is the value of unknown angle x?`;
    } else {
      const knownA = 25 + ((worldId * 13 + qIndex * 7) % 45);
      const knownB = 20 + ((worldId * 11 + qIndex * 19) % 45);
      speechText = `${world.character} has three angles meeting at a point on a straight line. The known angles are ${knownA} degrees and ${knownB} degrees. What is unknown angle x?`;
    }
    WORLD_AUDIO_ITEMS.push({
      key: `w${worldId}_q${qIndex}`,
      text: speechText
    });
  }
}

const ALL_AUDIO_ITEMS = [...PHASE_AUDIO_ITEMS, ...WORLD_AUDIO_ITEMS];

function generateAudio(item) {
  return new Promise((resolve, reject) => {
    const filePath = path.join(AUDIO_DIR, `${item.key}.mp3`);

    // Skip if already exists
    if (fs.existsSync(filePath) && fs.statSync(filePath).size > 1000) {
      console.log(`✓ Skipped (exists): ${item.key}.mp3`);
      return resolve();
    }

    console.log(`Generating audio for [${item.key}]: "${item.text.substring(0, 40)}..."`);

    const payload = JSON.stringify({
      text: item.text,
      model_id: 'eleven_multilingual_v2',
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75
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

    const req = https.request(options, (res) => {
      if (res.statusCode !== 200) {
        let errData = '';
        res.on('data', chunk => errData += chunk);
        res.on('end', () => {
          console.error(`❌ ElevenLabs API Error for [${item.key}] (${res.statusCode}): ${errData}`);
          reject(new Error(`API Error ${res.statusCode}`));
        });
        return;
      }

      const fileStream = fs.createWriteStream(filePath);
      res.pipe(fileStream);

      fileStream.on('finish', () => {
        fileStream.close();
        console.log(`✅ Saved: ${item.key}.mp3`);
        resolve();
      });

      fileStream.on('error', (err) => {
        fs.unlink(filePath, () => {});
        reject(err);
      });
    });

    req.on('error', (err) => {
      console.error(`❌ Request Failed for [${item.key}]:`, err.message);
      reject(err);
    });

    req.write(payload);
    req.end();
  });
}

async function run() {
  console.log(`🚀 Generating ${ALL_AUDIO_ITEMS.length} MP3 files using ElevenLabs Voice ID: ${VOICE_ID}...`);
  for (let i = 0; i < ALL_AUDIO_ITEMS.length; i++) {
    const item = ALL_AUDIO_ITEMS[i];
    try {
      await generateAudio(item);
      // Small pause to prevent rate limiting
      await new Promise(r => setTimeout(r, 200));
    } catch (err) {
      console.error(`Error processing ${item.key}:`, err.message);
    }
  }
  console.log(`🎉 Audio generation complete! All files saved in public/audio/`);
}

run();
