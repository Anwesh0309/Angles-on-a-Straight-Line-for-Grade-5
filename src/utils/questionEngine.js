/**
 * Question Generation Engine (FR-6)
 * Generates 10 deterministic 2-angle or 3-angle straight-line questions per world,
 * each with a designated audio key for ElevenLabs voice narration.
 */
import { WORLDS } from '../data/worldsData';

// Deterministic Pseudo-Random Distractor Shuffler
function getDeterministicOptions(correct, sumKnowns, seed) {
  const candidateSet = new Set();

  if (sumKnowns > 0 && sumKnowns < 180 && sumKnowns !== correct) {
    candidateSet.add(sumKnowns);
  }

  [correct + 10, correct - 10, correct + 20, correct - 20, 180 - correct].forEach(val => {
    if (val > 0 && val < 180 && val !== correct) {
      candidateSet.add(val);
    }
  });

  let fillOffset = 5;
  while (candidateSet.size < 6) {
    const val = correct + (candidateSet.size % 2 === 0 ? fillOffset : -fillOffset);
    if (val > 0 && val < 180 && val !== correct) {
      candidateSet.add(val);
    }
    fillOffset += 5;
  }

  const candidateArray = Array.from(candidateSet);
  // Pick 3 distractors deterministically
  const d1 = candidateArray[seed % candidateArray.length];
  const d2 = candidateArray[(seed + 2) % candidateArray.length];
  const d3 = candidateArray[(seed + 4) % candidateArray.length];

  const opts = Array.from(new Set([correct, d1, d2, d3]));
  while (opts.length < 4) {
    const nextVal = (correct + opts.length * 12) % 170 + 5;
    if (!opts.includes(nextVal)) opts.push(nextVal);
  }

  // Sort options deterministically
  return opts.sort((a, b) => a - b);
}

export function generateQuestion(worldId, qIndex) {
  const world = WORLDS[worldId] || WORLDS[0];
  const isThreeAngle = (qIndex % 3 === 2); // Every 3rd question is 3-angle

  let segments = [];
  let correct = 0;
  let prompt = '';
  let speechPrompt = '';
  let explanation = '';
  let sumKnowns = 0;
  const audioKey = `w${worldId}_q${qIndex}`;

  if (!isThreeAngle) {
    // 2-Angle Split: a + x = 180
    const knownA = 30 + ((worldId * 17 + qIndex * 23) % 115);
    correct = 180 - knownA;
    sumKnowns = knownA;

    segments = [
      { deg: knownA, label: `${knownA}°`, unknown: false },
      { deg: correct, label: 'x°', unknown: true }
    ];

    prompt = `${world.character} is measuring a ${world.noun} on a straight line. If one angle is ${knownA}°, what is the value of unknown angle x°?`;
    speechPrompt = `${world.character} is measuring a ${world.noun} on a straight line. If one angle is ${knownA} degrees, what is the value of unknown angle x?`;
    explanation = `Angles on a straight line add up to 180°. Subtract the known angle from 180°:\n180° - ${knownA}° = ${correct}°.`;
  } else {
    // 3-Angle Split: a + b + x = 180
    const knownA = 25 + ((worldId * 13 + qIndex * 7) % 45);
    const knownB = 20 + ((worldId * 11 + qIndex * 19) % 45);
    sumKnowns = knownA + knownB;
    correct = 180 - sumKnowns;

    segments = [
      { deg: knownA, label: `${knownA}°`, unknown: false },
      { deg: knownB, label: `${knownB}°`, unknown: false },
      { deg: correct, label: 'x°', unknown: true }
    ];

    prompt = `${world.character} has three angles meeting at a point on a straight line. The known angles are ${knownA}° and ${knownB}°. What is unknown angle x°?`;
    speechPrompt = `${world.character} has three angles meeting at a point on a straight line. The known angles are ${knownA} degrees and ${knownB} degrees. What is unknown angle x?`;
    explanation = `Angles on a straight line add up to 180°.\nSum of known angles = ${knownA}° + ${knownB}° = ${sumKnowns}°.\nSubtract from 180°: 180° - ${sumKnowns}° = ${correct}°.`;
  }

  const options = getDeterministicOptions(correct, sumKnowns, worldId * 10 + qIndex);

  return {
    id: `q_${worldId}_${qIndex}`,
    worldId,
    audioKey,
    prompt,
    speechPrompt,
    segments,
    options,
    correct,
    explanation,
    isThreeAngle
  };
}

export function generateWorldQuiz(worldId) {
  const questions = [];
  for (let i = 0; i < 10; i++) {
    questions.push(generateQuestion(worldId, i));
  }
  return questions;
}
