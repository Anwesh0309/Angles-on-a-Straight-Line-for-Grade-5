// Audio Manager strictly utilizing pre-rendered ElevenLabs MP3 files generated with Voice ID Xb7hH8MSUJpSbSDYk0k2

class AudioManager {
  constructor() {
    this.muted = false;
    this.currentAudio = null;
    this.audioCache = {};
    this.lastAudioKey = null;
  }

  setMuted(muted) {
    this.muted = muted;
    if (muted) {
      this.stop();
    } else {
      if (this.lastAudioKey) {
        this.playAudioKey(this.lastAudioKey);
      }
    }
  }

  isMuted() {
    return this.muted;
  }

  stop() {
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch (e) {}
      this.currentAudio = null;
    }
  }

  playAudioKey(key) {
    if (!key) return;
    this.lastAudioKey = key;

    this.stop();

    if (this.muted) return;

    const audioPath = `/audio/${key}.mp3`;

    if (!this.audioCache[key]) {
      this.audioCache[key] = new Audio(audioPath);
    }

    const audio = this.audioCache[key];
    this.currentAudio = audio;
    audio.currentTime = 0;

    audio.play().catch((err) => {
      console.warn(`Could not play ElevenLabs audio for key "${key}":`, err);
    });
  }

  speakText() {
    // Browser web speech fallback disabled completely.
    // Module strictly uses ElevenLabs Voice ID Xb7hH8MSUJpSbSDYk0k2 MP3 files.
  }
}

export const audioManager = new AudioManager();
