/**
 * Web Audio API Engine for Redragon H25 Pro 7.1 Virtual Surround Simulator
 */

class AudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private currentTrackId: string | null = null;
  private isSurround71 = true;
  private timerId: number | null = null;
  private masterGain: GainNode | null = null;
  private pannerNode: StereoPannerNode | PannerNode | null = null;
  private bassFilter: BiquadFilterNode | null = null;
  private presenceFilter: BiquadFilterNode | null = null;
  private spatialReverb: ConvolverNode | null = null;
  private panInterval: number | null = null;

  public init() {
    if (!this.ctx) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtxClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setSurroundMode(enabled: boolean) {
    this.isSurround71 = enabled;
    this.updateDspNodes();
  }

  private updateDspNodes() {
    if (!this.ctx || !this.bassFilter || !this.presenceFilter || !this.masterGain) return;

    const now = this.ctx.currentTime;

    if (this.isSurround71) {
      // 53mm Driver Simulation: Deep punchy sub-bass + crisp positional highs
      this.bassFilter.gain.setTargetAtTime(7.5, now, 0.1);
      this.presenceFilter.gain.setTargetAtTime(5.0, now, 0.1);
    } else {
      // Standard Flat Stereo Simulation
      this.bassFilter.gain.setTargetAtTime(0, now, 0.1);
      this.presenceFilter.gain.setTargetAtTime(-2.0, now, 0.1);
    }
  }

  public playTrack(trackId: string, surround: boolean, onProgress?: (angle: number, step: number) => void) {
    this.init();
    if (!this.ctx) return;

    this.stop();
    this.isPlaying = true;
    this.currentTrackId = trackId;
    this.isSurround71 = surround;

    // Master chain setup
    const now = this.ctx.currentTime;
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.7, now);

    this.bassFilter = this.ctx.createBiquadFilter();
    this.bassFilter.type = 'lowshelf';
    this.bassFilter.frequency.setValueAtTime(110, now);

    this.presenceFilter = this.ctx.createBiquadFilter();
    this.presenceFilter.type = 'peaking';
    this.presenceFilter.frequency.setValueAtTime(3200, now);
    this.presenceFilter.Q.setValueAtTime(1.2, now);

    let panner: StereoPannerNode | null = null;
    if (this.ctx.createStereoPanner) {
      panner = this.ctx.createStereoPanner();
      this.pannerNode = panner;
    }

    this.updateDspNodes();

    // Connect node chain
    if (panner) {
      this.bassFilter.connect(this.presenceFilter);
      this.presenceFilter.connect(panner);
      panner.connect(this.masterGain);
    } else {
      this.bassFilter.connect(this.presenceFilter);
      this.presenceFilter.connect(this.masterGain);
    }
    this.masterGain.connect(this.ctx.destination);

    // Dynamic Sound generation loop based on track
    let currentAngle = 0;
    let step = 0;

    const playSoundLoop = () => {
      if (!this.isPlaying || !this.ctx || !this.bassFilter) return;

      const time = this.ctx.currentTime;
      step++;

      if (trackId === 'footsteps') {
        // Rotating footsteps around listener
        const angleSpeed = this.isSurround71 ? 0.25 : 0.08;
        currentAngle += angleSpeed;
        const panValue = this.isSurround71 ? Math.sin(currentAngle) : Math.sin(currentAngle) * 0.4;
        
        if (panner) {
          panner.pan.setTargetAtTime(panValue, time, 0.05);
        }

        // Generate synthetic footstep / crunch sound
        const osc = this.ctx.createOscillator();
        const noiseGain = this.ctx.createGain();
        const noiseFilter = this.ctx.createBiquadFilter();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(75, time);
        osc.frequency.exponentialRampToValueAtTime(35, time + 0.12);

        noiseFilter.type = 'bandpass';
        noiseFilter.frequency.setValueAtTime(1800 + Math.random() * 400, time);
        noiseFilter.Q.setValueAtTime(3.0, time);

        // Noise buffer for footstep gravel texture
        const bufferSize = this.ctx.sampleRate * 0.12;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
        }

        const noiseSrc = this.ctx.createBufferSource();
        noiseSrc.buffer = buffer;

        noiseGain.gain.setValueAtTime(0.6, time);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);

        const oscGain = this.ctx.createGain();
        oscGain.gain.setValueAtTime(0.8, time);
        oscGain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);

        noiseSrc.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(this.bassFilter);

        osc.connect(oscGain);
        oscGain.connect(this.bassFilter);

        noiseSrc.start(time);
        osc.start(time);
        noiseSrc.stop(time + 0.13);
        osc.stop(time + 0.13);

        if (onProgress) {
          onProgress(((currentAngle % (Math.PI * 2)) / (Math.PI * 2)) * 360, step);
        }

        this.timerId = window.setTimeout(playSoundLoop, 420);
      } else if (trackId === 'gunfire') {
        // Combat bursts and explosion
        const isExplosion = step % 4 === 0;
        const panValue = isExplosion ? (Math.random() * 1.6 - 0.8) : (Math.random() * 1.4 - 0.7);
        if (panner) {
          panner.pan.setTargetAtTime(this.isSurround71 ? panValue : panValue * 0.3, time, 0.05);
        }

        if (isExplosion) {
          // Deep Sub Bass explosion
          const osc = this.ctx.createOscillator();
          const oscGain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(140, time);
          osc.frequency.exponentialRampToValueAtTime(28, time + 0.6);

          oscGain.gain.setValueAtTime(this.isSurround71 ? 1.0 : 0.4, time);
          oscGain.gain.exponentialRampToValueAtTime(0.001, time + 0.6);

          osc.connect(oscGain);
          oscGain.connect(this.bassFilter);
          osc.start(time);
          osc.stop(time + 0.62);
        } else {
          // Tactical Burst
          for (let shot = 0; shot < 3; shot++) {
            const shotTime = time + shot * 0.08;
            const osc = this.ctx.createOscillator();
            const oscGain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(320, shotTime);
            osc.frequency.exponentialRampToValueAtTime(45, shotTime + 0.06);

            oscGain.gain.setValueAtTime(0.5, shotTime);
            oscGain.gain.exponentialRampToValueAtTime(0.001, shotTime + 0.06);

            osc.connect(oscGain);
            oscGain.connect(this.bassFilter);
            osc.start(shotTime);
            osc.stop(shotTime + 0.07);
          }
        }

        if (onProgress) {
          onProgress((step * 45) % 360, step);
        }

        this.timerId = window.setTimeout(playSoundLoop, 650);
      } else {
        // Ambient spatial atmospheric chords + laser pulse
        currentAngle += 0.2;
        const panValue = Math.sin(currentAngle);
        if (panner) {
          panner.pan.setTargetAtTime(this.isSurround71 ? panValue : panValue * 0.25, time, 0.1);
        }

        const chordFreqs = [220, 277.18, 329.63, 440];
        const baseFreq = chordFreqs[step % chordFreqs.length];

        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(baseFreq, time);
        osc.frequency.linearRampToValueAtTime(baseFreq * 1.02, time + 0.8);

        oscGain.gain.setValueAtTime(0.01, time);
        oscGain.gain.linearRampToValueAtTime(this.isSurround71 ? 0.35 : 0.15, time + 0.2);
        oscGain.gain.exponentialRampToValueAtTime(0.001, time + 0.85);

        osc.connect(oscGain);
        oscGain.connect(this.bassFilter);
        osc.start(time);
        osc.stop(time + 0.9);

        if (onProgress) {
          onProgress(((currentAngle % (Math.PI * 2)) / (Math.PI * 2)) * 360, step);
        }

        this.timerId = window.setTimeout(playSoundLoop, 500);
      }
    };

    playSoundLoop();
  }

  public stop() {
    this.isPlaying = false;
    this.currentTrackId = null;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      } catch {
        // ignore
      }
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getCurrentTrack(): string | null {
    return this.currentTrackId;
  }
}

export const audioEngine = new AudioEngine();
