import { after, afterEach, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';

import {
  CHIME_NOTES,
  STORAGE_KEY,
  Soundscape,
  WALTZ_LOOP_BEATS,
  WALTZ_LOOP_SECONDS,
  WALTZ_TEMPO_BPM,
  buildWaltzEvents,
  createImpulseData,
  createSeededRandom,
  midiToFrequency,
} from '../../src/audio.js';

// ---------------------------------------------------------------------------
// Global stubs
// ---------------------------------------------------------------------------

const ORIGINAL_LOCAL_STORAGE = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
const ORIGINAL_AUDIO_CONTEXT = Object.getOwnPropertyDescriptor(globalThis, 'AudioContext');

function setGlobal(name, value) {
  Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
}

function restoreGlobal(name, descriptor) {
  if (descriptor) Object.defineProperty(globalThis, name, descriptor);
  else delete globalThis[name];
}

function installStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  const storage = {
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      map.set(key, String(value));
    },
    removeItem(key) {
      map.delete(key);
    },
    clear() {
      map.clear();
    },
    key(index) {
      return Array.from(map.keys())[index] ?? null;
    },
    get length() {
      return map.size;
    },
    _map: map,
  };
  setGlobal('localStorage', storage);
  return storage;
}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Simulate the scheduler running over `seconds` of audio time in small steps.
 * Steps stay well under the 350 ms lookahead so every waltz note is scheduled
 * on time (no dropped notes, no re-anchoring); calling `_scheduleTick()` manually
 * keeps the test independent of real timer jitter.
 */
function advanceMusic(audio, ctx, seconds, step = 0.25) {
  let remaining = seconds;
  while (remaining > 1e-9) {
    const dt = Math.min(step, remaining);
    ctx.advance(dt);
    audio._scheduleTick();
    remaining -= dt;
  }
}

// ---------------------------------------------------------------------------
// Minimal Web Audio mock (enough to exercise the real scheduling/graph code)
// ---------------------------------------------------------------------------

class MockParam {
  constructor(value = 0) {
    this.value = value;
    this.events = [];
  }
  _push(type, value, time) {
    this.events.push({ type, value, time });
  }
  setValueAtTime(value, time) {
    this._push('setValueAtTime', value, time);
    this.value = value;
    return this;
  }
  linearRampToValueAtTime(value, time) {
    this._push('linearRampToValueAtTime', value, time);
    this.value = value;
    return this;
  }
  exponentialRampToValueAtTime(value, time) {
    this._push('exponentialRampToValueAtTime', value, time);
    this.value = value;
    return this;
  }
  setTargetAtTime(value, time, constant) {
    this._push('setTargetAtTime', value, time, constant);
    this.value = value;
    return this;
  }
  cancelScheduledValues(time) {
    this._push('cancelScheduledValues', null, time);
    return this;
  }
  cancelAndHoldAtTime(time) {
    this._push('cancelAndHoldAtTime', null, time);
    return this;
  }
}

class MockNode {
  constructor(ctx, kind) {
    this.ctx = ctx;
    this.kind = kind;
    this.connections = new Set();
  }
  connect(target) {
    this.connections.add(target);
    return target;
  }
  disconnect(target) {
    if (target) this.connections.delete(target);
    else this.connections.clear();
  }
}

class MockGainNode extends MockNode {
  constructor(ctx) {
    super(ctx, 'gain');
    this.gain = new MockParam(1);
  }
}

class MockOscillatorNode extends MockNode {
  constructor(ctx) {
    super(ctx, 'oscillator');
    this.frequency = new MockParam(440);
    this.detune = new MockParam(0);
    this.type = 'sine';
    this.onended = null;
    this.started = false;
    this.startTime = null;
    this.stopTime = null;
    this.ended = false;
  }
  start(when = 0) {
    if (this.started) throw new Error('oscillator started twice');
    this.started = true;
    this.startTime = when;
  }
  stop(when = 0) {
    this.stopTime = when;
    this.ctx._scheduleEnd(this);
  }
}

class MockBufferSourceNode extends MockNode {
  constructor(ctx) {
    super(ctx, 'buffer-source');
    this.buffer = null;
    this.loop = false;
    this.onended = null;
    this.started = false;
    this.startTime = null;
    this.stopTime = null;
    this.offset = 0;
    this.ended = false;
  }
  start(when = 0, offset = 0) {
    if (this.started) throw new Error('buffer source started twice');
    this.started = true;
    this.startTime = when;
    this.offset = offset;
  }
  stop(when = 0) {
    this.stopTime = when;
    this.ctx._scheduleEnd(this);
  }
}

class MockConvolverNode extends MockNode {
  constructor(ctx) {
    super(ctx, 'convolver');
    this.buffer = null;
    this.normalize = true;
  }
}

class MockBiquadFilterNode extends MockNode {
  constructor(ctx) {
    super(ctx, 'biquad');
    this.type = 'lowpass';
    this.frequency = new MockParam(350);
    this.Q = new MockParam(1);
    this.gain = new MockParam(0);
  }
}

class MockStereoPannerNode extends MockNode {
  constructor(ctx) {
    super(ctx, 'panner');
    this.pan = new MockParam(0);
  }
}

class MockAudioBuffer {
  constructor(channels, length, sampleRate) {
    this.numberOfChannels = channels;
    this.length = length;
    this.sampleRate = sampleRate;
    this.duration = length / sampleRate;
    this._channels = Array.from({ length: channels }, () => new Float32Array(length));
  }
  getChannelData(channel) {
    return this._channels[channel];
  }
}

class MockAudioContext {
  constructor() {
    this.state = 'suspended';
    this.currentTime = 0;
    this.sampleRate = 48000;
    this.destination = new MockNode(this, 'destination');
    this.created = {
      gains: [],
      oscillators: [],
      sources: [],
      convolvers: [],
      filters: [],
      panners: [],
      buffers: [],
    };
    this._listeners = new Map();
    this._ending = new Set();
    this.resumeCalls = 0;
    this.suspendCalls = 0;
    this.closeCalls = 0;
    this.rejectResume = false;
    MockAudioContext.instances.push(this);
  }

  createGain() {
    const node = new MockGainNode(this);
    this.created.gains.push(node);
    return node;
  }
  createOscillator() {
    const node = new MockOscillatorNode(this);
    this.created.oscillators.push(node);
    return node;
  }
  createBufferSource() {
    const node = new MockBufferSourceNode(this);
    this.created.sources.push(node);
    return node;
  }
  createConvolver() {
    const node = new MockConvolverNode(this);
    this.created.convolvers.push(node);
    return node;
  }
  createBiquadFilter() {
    const node = new MockBiquadFilterNode(this);
    this.created.filters.push(node);
    return node;
  }
  createStereoPanner() {
    const node = new MockStereoPannerNode(this);
    this.created.panners.push(node);
    return node;
  }
  createBuffer(channels, length, sampleRate) {
    const buffer = new MockAudioBuffer(channels, length, sampleRate);
    this.created.buffers.push(buffer);
    return buffer;
  }

  addEventListener(type, listener) {
    if (!this._listeners.has(type)) this._listeners.set(type, new Set());
    this._listeners.get(type).add(listener);
  }
  removeEventListener(type, listener) {
    this._listeners.get(type)?.delete(listener);
  }
  _emit(type) {
    for (const listener of Array.from(this._listeners.get(type) ?? [])) {
      listener({ type, target: this });
    }
  }
  async resume() {
    this.resumeCalls++;
    if (this.rejectResume) throw new Error('blocked by autoplay policy');
    this.state = 'running';
    this._emit('statechange');
  }
  async suspend() {
    this.suspendCalls++;
    this.state = 'suspended';
    this._emit('statechange');
  }
  async close() {
    this.closeCalls++;
    this.state = 'closed';
    this._emit('statechange');
  }

  _scheduleEnd(node) {
    this._ending.add(node);
  }
  /** Advance the fake clock and fire onended for nodes whose stop time passed. */
  advance(seconds) {
    this.currentTime += seconds;
    for (const node of Array.from(this._ending)) {
      if (!node.ended && node.stopTime !== null && node.stopTime <= this.currentTime) {
        node.ended = true;
        if (typeof node.onended === 'function') node.onended({ type: 'ended', target: node });
      }
    }
  }
  activeOscillators() {
    return this.created.oscillators.filter(
      (osc) => osc.started && !osc.ended && (osc.stopTime === null || osc.stopTime > this.currentTime),
    );
  }
  activeSources() {
    return this.created.sources.filter(
      (src) => src.started && !src.ended && (src.stopTime === null || src.stopTime > this.currentTime),
    );
  }
}
MockAudioContext.instances = [];

const audios = [];

function makeAudio() {
  const audio = new Soundscape();
  audios.push(audio);
  return audio;
}

async function unlockMock() {
  setGlobal('AudioContext', MockAudioContext);
  const audio = makeAudio();
  const ok = await audio.unlock();
  assert.equal(ok, true);
  const ctx = MockAudioContext.instances.at(-1);
  assert.equal(ctx.state, 'running');
  return { audio, ctx };
}

beforeEach(() => {
  installStorage();
  MockAudioContext.instances = [];
  setGlobal('AudioContext', undefined);
});

afterEach(async () => {
  for (const audio of audios.splice(0)) {
    try {
      await audio.dispose();
    } catch {
      // Tests may have already disposed it.
    }
  }
});

after(() => {
  restoreGlobal('localStorage', ORIGINAL_LOCAL_STORAGE);
  restoreGlobal('AudioContext', ORIGINAL_AUDIO_CONTEXT);
});

// ---------------------------------------------------------------------------
// Pure helpers
// ---------------------------------------------------------------------------

test('midiToFrequency maps standard pitches and is safe for junk input', () => {
  assert.equal(midiToFrequency(69), 440);
  assert.equal(midiToFrequency(81), 880);
  assert.ok(Math.abs(midiToFrequency(60) - 261.625565) < 0.001);
  assert.ok(Math.abs(midiToFrequency(72) - 523.251131) < 0.001);
  assert.equal(midiToFrequency(69 + 12), midiToFrequency(69) * 2);
  assert.equal(midiToFrequency('nope'), 440);
  assert.equal(midiToFrequency(NaN), 440);
  assert.equal(midiToFrequency(undefined), 440);
});

test('createSeededRandom is deterministic and stays in [0, 1)', () => {
  const a = createSeededRandom(123);
  const b = createSeededRandom(123);
  const c = createSeededRandom(124);
  const seqA = Array.from({ length: 20 }, () => a());
  const seqB = Array.from({ length: 20 }, () => b());
  const seqC = Array.from({ length: 20 }, () => c());
  assert.deepEqual(seqA, seqB);
  assert.notDeepEqual(seqA, seqC);
  for (const value of seqA) {
    assert.ok(value >= 0 && value < 1);
  }
});

test('buildWaltzEvents returns a sorted, original 16-bar F-major waltz loop', () => {
  const events = buildWaltzEvents();
  const roles = events.reduce((acc, event) => {
    acc[event.role] = (acc[event.role] || 0) + 1;
    return acc;
  }, {});

  assert.equal(WALTZ_TEMPO_BPM, 80);
  assert.equal(WALTZ_LOOP_BEATS, 48);
  assert.equal(WALTZ_LOOP_SECONDS, 36);
  assert.equal(events.length, 131);
  assert.deepEqual(roles, { bass: 16, chord: 64, melody: 51 });

  // Sorted, in-range, unique (beat, midi) pairs, inside the 48-beat loop.
  const seen = new Set();
  let previousBeat = -1;
  for (const event of events) {
    assert.ok(Number.isFinite(event.beat));
    assert.ok(event.beat >= previousBeat, 'events must be sorted by beat');
    previousBeat = event.beat;
    assert.ok(event.midi >= 48 && event.midi <= 96, `midi ${event.midi} in music-box range`);
    assert.ok(event.velocity > 0 && event.velocity <= 0.7);
    assert.ok(event.beat >= 0 && event.beat < WALTZ_LOOP_BEATS);
    const key = `${event.beat}:${event.midi}`;
    assert.ok(!seen.has(key), `duplicate note at beat ${event.beat}`);
    seen.add(key);
  }
  assert.equal(events.at(-1).beat, 47);

  // Every note belongs to F major (F G A Bb C D E), so the loop is consonant.
  const fMajor = new Set([0, 2, 4, 5, 7, 9, 10]);
  for (const event of events) {
    assert.ok(fMajor.has(((event.midi % 12) + 12) % 12), `midi ${event.midi} outside F major`);
  }

  // Every bar has the oom-pah-pah accompaniment on beats 1, 2, 3.
  for (let bar = 0; bar < 16; bar++) {
    const base = bar * 3;
    const bass = events.filter((e) => e.role === 'bass' && e.beat === base);
    assert.equal(bass.length, 1, `bar ${bar + 1} needs one bass note`);
    for (const offset of [1, 2]) {
      const chord = events.filter((e) => e.role === 'chord' && e.beat === base + offset);
      assert.equal(chord.length, 2, `bar ${bar + 1} beat ${offset + 1} needs two chord tones`);
    }
  }

  // Originality sanity check: no three consecutive melody notes on the same pitch
  // (the Jingle Bells motif, and most nursery-rhyme clichés, rely on such runs).
  const melody = events.filter((e) => e.role === 'melody').map((e) => e.midi);
  for (let i = 2; i < melody.length; i++) {
    assert.ok(
      !(melody[i] === melody[i - 1] && melody[i] === melody[i - 2]),
      'melody should not contain a repeated three-note motif',
    );
  }
  // The loop ends on a tonic F-major arpeggio.
  assert.deepEqual(melody.slice(-3), [77, 81, 84]);
});

test('CHIME_NOTES is an ascending seven-note pentatonic scale', () => {
  assert.equal(CHIME_NOTES.length, 7);
  const pentatonic = new Set([0, 2, 5, 7, 9]); // C D F G A (F major pentatonic)
  for (let i = 0; i < CHIME_NOTES.length; i++) {
    assert.ok(pentatonic.has(CHIME_NOTES[i] % 12));
    if (i > 0) assert.ok(CHIME_NOTES[i] > CHIME_NOTES[i - 1]);
  }
});

test('createImpulseData builds a deterministic, dark, stereo impulse response', () => {
  const options = { sampleRate: 48000, duration: 2.4, seed: 0x1234 };
  const a = createImpulseData(options);
  const b = createImpulseData(options);
  const c = createImpulseData({ ...options, seed: 0x4321 });

  assert.equal(a.sampleRate, 48000);
  assert.equal(a.left.length, Math.round(48000 * 2.4));
  assert.equal(a.right.length, a.left.length);
  assert.ok(Math.abs(a.duration - 2.4) < 1e-9);
  assert.ok(a.left instanceof Float32Array);
  assert.ok(a.right instanceof Float32Array);

  // Deterministic for a seed; different seed → different noise. (Compare after
  // the predelay, which is silent by design.)
  const predelaySamples = Math.floor(0.014 * 48000);
  const slice = (arr) => Array.from(arr.subarray(predelaySamples, predelaySamples + 500));
  assert.deepEqual(slice(a.left), slice(b.left));
  assert.deepEqual(slice(a.right), slice(b.right));
  assert.notDeepEqual(slice(a.left), slice(c.left));
  assert.notDeepEqual(slice(a.left), slice(a.right));

  // Stereo: left and right channels are decorrelated, not copies.
  let diff = 0;
  for (let i = 0; i < 2000; i++) diff += Math.abs(a.left[i] - a.right[i]);
  assert.ok(diff > 1, 'stereo channels should differ');

  // Finite, bounded, normalized to the configured peak.
  let peak = 0;
  for (let i = 0; i < a.left.length; i++) {
    assert.ok(Number.isFinite(a.left[i]));
    assert.ok(Number.isFinite(a.right[i]));
    peak = Math.max(peak, Math.abs(a.left[i]), Math.abs(a.right[i]));
  }
  assert.ok(Math.abs(peak - 0.82) < 0.02, `peak ${peak} should be normalised`);

  // Predelay ≈ 14 ms of silence at the head, and a decaying tail.
  assert.ok(a.left.subarray(0, predelaySamples).every((v) => v === 0), 'predelay should be silent');
  const headRms = Math.sqrt(Array.from(a.left.subarray(predelaySamples, predelaySamples + 4800)).reduce((s, v) => s + v * v, 0) / 4800);
  assert.ok(headRms > 0.01, 'impulse should begin right after the predelay');
  const tailStart = a.left.length - 4800;
  const tailRms = Math.sqrt(Array.from(a.left.subarray(tailStart)).reduce((s, v) => s + v * v, 0) / 4800);
  assert.ok(tailRms < headRms * 0.05, 'impulse tail should be much quieter than its head');
});

test('createImpulseData handles unusual options without throwing', () => {
  const tiny = createImpulseData({ sampleRate: 8000, duration: 0 });
  assert.ok(tiny.left.length >= 1);
  assert.equal(tiny.left.length, tiny.right.length);
  assert.ok(tiny.left.every((v) => Number.isFinite(v)));
  const odd = createImpulseData({ sampleRate: 44100, duration: 0.5, predelay: 0, decay: 0.5, damping: 1, seed: 7 });
  assert.equal(odd.left.length, Math.round(44100 * 0.5));
  assert.ok(odd.left.some((v) => v !== 0));
});

// ---------------------------------------------------------------------------
// Graceful degradation and persistence (no Web Audio)
// ---------------------------------------------------------------------------

test('falls back silently when AudioContext is unavailable', async () => {
  const audio = makeAudio();
  assert.equal(audio.muted, false);
  assert.equal(audio.unlocked, false);
  assert.equal(audio.musicPlaying, false);

  // Before unlock every method is a safe no-op.
  audio.chime(0);
  audio.sparkle();
  audio.wish();
  audio.heart();
  audio.storm();
  audio.bell();
  audio.letter();
  audio.uiClick();
  audio.stopMusic();
  await audio.suspend();
  assert.equal(await audio.resume(), false);
  assert.equal(await audio.unlock(), false);
  assert.equal(await audio.startMusic(), false);
  assert.equal(audio.musicPlaying, false);

  await audio.dispose();
  assert.equal(audio.unlocked, false);
  assert.equal(await audio.startMusic(), false);
  audio.chime(3);
  await audio.suspend();
  assert.equal(await audio.resume(), false);
  await audio.dispose(); // idempotent
});

test('tolerates an AudioContext constructor that throws', async () => {
  setGlobal(
    'AudioContext',
    class ThrowingAudioContext {
      constructor() {
        throw new Error('audio is not available');
      }
    },
  );
  const audio = makeAudio();
  assert.equal(await audio.unlock(), false);
  assert.equal(audio.unlocked, false);
  assert.equal(await audio.startMusic(), false);
  audio.chime(1);
  audio.sparkle();
  await audio.dispose();
});

test('persists the mute preference in localStorage under pinkmas.sound.v1', () => {
  const storage = installStorage();
  const a = makeAudio();
  assert.equal(a.muted, false);
  assert.equal(STORAGE_KEY, 'pinkmas.sound.v1');

  a.setMuted(true);
  assert.equal(a.muted, true);
  assert.equal(storage.getItem(STORAGE_KEY), 'off');

  // A fresh instance reads the stored preference.
  const b = makeAudio();
  assert.equal(b.muted, true);

  b.setMuted(false);
  assert.equal(b.muted, false);
  assert.equal(storage.getItem(STORAGE_KEY), 'on');
  assert.equal(makeAudio().muted, false);
});

test('only the stored value "off" starts muted', () => {
  installStorage({ [STORAGE_KEY]: 'off' });
  assert.equal(makeAudio().muted, true);
  for (const value of ['on', '', 'muted', 'OFF', 'false', '{"muted":true}']) {
    installStorage({ [STORAGE_KEY]: value });
    assert.equal(makeAudio().muted, false, `stored value ${JSON.stringify(value)} means on`);
  }
  setGlobal('localStorage', undefined);
  assert.equal(makeAudio().muted, false);
});

test('survives localStorage that throws', () => {
  setGlobal('localStorage', {
    getItem() {
      throw new Error('denied');
    },
    setItem() {
      throw new Error('denied');
    },
  });
  const audio = makeAudio();
  assert.equal(audio.muted, false);
  assert.doesNotThrow(() => audio.setMuted(true));
  assert.equal(audio.muted, true);
  assert.doesNotThrow(() => audio.setMuted(false));
  assert.equal(audio.muted, false);
});

// ---------------------------------------------------------------------------
// Mock Web Audio: lifecycle, graph and persistence
// ---------------------------------------------------------------------------

test('does not create an AudioContext until unlock() and reuses it afterwards', async () => {
  setGlobal('AudioContext', MockAudioContext);
  const audio = makeAudio();
  assert.equal(MockAudioContext.instances.length, 0);

  // Getters and one-shots must not create a context.
  void audio.muted;
  void audio.unlocked;
  void audio.musicPlaying;
  audio.chime(0);
  audio.sparkle();
  audio.wish();
  audio.heart();
  audio.storm();
  audio.bell();
  audio.letter();
  audio.uiClick();
  audio.stopMusic();
  await audio.suspend();
  assert.equal(await audio.resume(), false);
  assert.equal(MockAudioContext.instances.length, 0);
  assert.equal(audio._ctx, null);

  assert.equal(await audio.unlock(), true);
  assert.equal(MockAudioContext.instances.length, 1);
  const ctx = MockAudioContext.instances[0];
  assert.equal(ctx.state, 'running');
  assert.equal(audio.unlocked, true);

  // Repeated unlocks reuse the same context and do not spuriously resume it.
  const resumesBefore = ctx.resumeCalls;
  assert.equal(await audio.unlock(), true);
  assert.equal(await audio.unlock(), true);
  assert.equal(MockAudioContext.instances.length, 1);
  assert.equal(ctx.resumeCalls, resumesBefore);
  assert.equal(audio.unlocked, true);
});

test('builds the expected graph: master ~0.18, buses through master, generated reverb', async () => {
  const { audio, ctx } = await unlockMock();
  const master = audio._master;
  const musicBus = audio._musicBus;
  const fxBus = audio._fxBus;

  assert.ok(master && musicBus && fxBus);
  assert.ok(Math.abs(master.gain.value - 0.18) < 1e-9, 'master gain should be ~0.18');
  assert.ok(master.connections.has(ctx.destination), 'master must drive the destination');
  assert.ok(musicBus.connections.has(master), 'music bus must route through master');
  assert.ok(fxBus.connections.has(master), 'effects bus must route through master');

  // Convolution reverb with a synthesized stereo impulse, fed by both buses.
  assert.ok(audio._reverb, 'ConvolverNode should exist');
  assert.equal(ctx.created.convolvers.length, 1);
  const buffer = audio._reverb.buffer;
  assert.ok(buffer);
  assert.equal(buffer.numberOfChannels, 2);
  assert.equal(buffer.length, Math.round(48000 * 2.4));
  assert.ok(audio._reverbWet && audio._reverbWet.connections.has(master));
  assert.ok(audio._reverb.connections.has(audio._reverbWet));
  // Two send gains connect buses to the convolver.
  const sendGains = ctx.created.gains.filter((g) => g.connections.has(audio._reverb));
  assert.equal(sendGains.length, 2);
  assert.ok(sendGains.some((g) => g.connections.size === 1 && audio._musicBus.connections.has(g)));
  assert.ok(sendGains.some((g) => audio._fxBus.connections.has(g)));
});

test('starts unmuted by default and muted from storage with master gain 0', async () => {
  installStorage({ [STORAGE_KEY]: 'off' });
  const { audio, ctx } = await unlockMock();
  assert.equal(audio.muted, true);
  assert.equal(audio.unlocked, true);
  assert.equal(audio._master.gain.value, 0);
  assert.equal(await audio.startMusic(), false);
  assert.equal(audio.musicPlaying, false);
  assert.equal(ctx.created.oscillators.length, 0);
});

test('unmuting without wanted music does not create a context; wanted music resumes on unmute', async () => {
  installStorage({ [STORAGE_KEY]: 'off' });
  setGlobal('AudioContext', MockAudioContext);

  // No music was requested: unmuting stays silent and lazy.
  const quiet = makeAudio();
  quiet.setMuted(false);
  await delay(15);
  assert.equal(MockAudioContext.instances.length, 0);
  assert.equal(quiet.musicPlaying, false);

  // Music was requested while muted: unmuting creates the context and starts it.
  installStorage({ [STORAGE_KEY]: 'off' });
  const wanted = makeAudio();
  assert.equal(await wanted.startMusic(), false);
  assert.equal(MockAudioContext.instances.length, 0, 'muted startMusic must not create a context');
  wanted.setMuted(false);
  await delay(15);
  assert.equal(MockAudioContext.instances.length, 1);
  assert.equal(wanted.muted, false);
  assert.equal(wanted.unlocked, true);
  assert.equal(wanted.musicPlaying, true);
  assert.ok(MockAudioContext.instances[0].created.oscillators.length > 0);
});

test('unlock() retries and starts wanted music when the first resume is blocked', async () => {
  class BlockedAudioContext extends MockAudioContext {
    constructor() {
      super();
      this.rejectResume = true;
    }
  }
  setGlobal('AudioContext', BlockedAudioContext);
  const audio = makeAudio();

  assert.equal(await audio.unlock(), false);
  assert.equal(audio.unlocked, false);
  const ctx = MockAudioContext.instances[0];
  assert.equal(ctx.state, 'suspended');

  // Unlock is blocked, so startMusic cannot play yet — but intent is remembered.
  assert.equal(await audio.startMusic(), false);
  assert.equal(audio.musicPlaying, false);

  ctx.rejectResume = false;
  assert.equal(await audio.unlock(), true);
  assert.equal(audio.unlocked, true);
  assert.equal(ctx.state, 'running');
  assert.equal(audio.musicPlaying, true, 'music intent should start once audio is live');
});

// ---------------------------------------------------------------------------
// Mock Web Audio: music scheduler
// ---------------------------------------------------------------------------

test('startMusic schedules soft music-box notes and never starts twice', async () => {
  // Reference: one startMusic call.
  const single = await unlockMock();
  assert.equal(await single.audio.startMusic(), true);
  assert.equal(single.audio.musicPlaying, true);
  advanceMusic(single.audio, single.ctx, 2.0);
  const singleCount = single.ctx.created.oscillators.length;
  assert.equal(singleCount, 32, 'beat-0 baseline (8) plus beats 2-3 of bar 1 (24)');

  // Three startMusic calls must produce exactly the same schedule.
  const triple = await unlockMock();
  await triple.audio.startMusic();
  await triple.audio.startMusic();
  await triple.audio.startMusic();
  assert.equal(triple.audio.musicPlaying, true);
  advanceMusic(triple.audio, triple.ctx, 2.0);
  const tripleOscs = triple.ctx.created.oscillators;
  assert.equal(tripleOscs.length, singleCount, 'startMusic must not double-schedule');

  // The exact same oscillator schedule (start time, pitch, waveform) as a single
  // start: no duplicated notes, no second loop running alongside the first.
  const signature = (oscs) =>
    oscs
      .map((osc) => `${osc.type}|${osc.startTime.toFixed(6)}|${osc.frequency.value.toFixed(3)}`)
      .sort();
  assert.deepEqual(signature(tripleOscs), signature(single.ctx.created.oscillators));

  // Scheduled pitches are genuine music-box partials, in a gentle register and gain.
  const firstOsc = tripleOscs[0];
  assert.ok(Math.abs(firstOsc.startTime - 0.12) < 1e-9, 'first note starts 120 ms after start');
  const fundamentalRatios = [1, 2, 3, 4.2];
  const baseFreq = firstOsc.frequency.value;
  assert.ok(baseFreq > 100 && baseFreq < 900);
  for (const ratio of fundamentalRatios) {
    assert.ok(
      tripleOscs.some((osc) => Math.abs(osc.frequency.value - baseFreq * ratio) < 1e-6),
      `music-box partial at ${ratio}x should be scheduled`,
    );
  }
  for (const osc of tripleOscs) {
    assert.equal(osc.type, 'sine');
    assert.ok(osc.frequency.value >= 40 && osc.frequency.value <= 4500);
  }
});

test('stopMusic fades, cancels the scheduler and leaves no timers or voices behind', async () => {
  const { audio, ctx } = await unlockMock();
  await audio.startMusic();
  advanceMusic(audio, ctx, 2.0);
  const scheduled = ctx.created.oscillators.length;
  assert.equal(scheduled, 32);
  assert.equal(audio._musicVoices.size > 0, true);

  audio.stopMusic();
  assert.equal(audio.musicPlaying, false);
  assert.equal(audio._musicTimer, null);
  assert.equal(audio._musicVoices.size, 0, 'voices are handed to the fade-out immediately');

  // No new notes are scheduled after stop, even as the clock advances.
  ctx.advance(4.0);
  await delay(160);
  assert.equal(ctx.created.oscillators.length, scheduled, 'stopped scheduler must not schedule notes');
  assert.equal(ctx.activeOscillators().length, 0, 'all faded voices must stop');
  assert.equal(audio._musicVoices.size, 0);

  // stopMusic is safe to call repeatedly and before any start.
  audio.stopMusic();
  audio.stopMusic();
  await audio.stopMusic();
  assert.equal(audio.musicPlaying, false);
});

test('start/stop cycles restart from the top and do not accumulate leaks', async () => {
  const { audio, ctx } = await unlockMock();

  for (let cycle = 0; cycle < 3; cycle++) {
    assert.equal(await audio.startMusic(), true);
    assert.equal(audio.musicPlaying, true);
    const before = ctx.created.oscillators.length;
    advanceMusic(audio, ctx, 1.2);
    assert.ok(ctx.created.oscillators.length > before, `cycle ${cycle + 1} should schedule notes`);
    audio.stopMusic();
    assert.equal(audio.musicPlaying, false);
    ctx.advance(3.0);
    await delay(120);
    assert.equal(ctx.activeOscillators().length, 0, `cycle ${cycle + 1} leaves no ringing voices`);
    assert.equal(audio._musicVoices.size, 0);
  }

  // Each restart begins from beat 0: first new note lands at currentTime + 0.12.
  const restartBase = ctx.currentTime + 0.12;
  const beforeRestart = ctx.created.oscillators.length;
  await audio.startMusic();
  const fresh = ctx.created.oscillators.slice(beforeRestart);
  assert.ok(fresh.length > 0);
  assert.ok(Math.abs(fresh[0].startTime - restartBase) < 1e-9);
  assert.equal(await audio.startMusic(), true);
  audio.stopMusic();
});

test('suspend pauses the scheduler and resume restarts wanted music', async () => {
  const { audio, ctx } = await unlockMock();
  await audio.startMusic();
  advanceMusic(audio, ctx, 1.5);
  const before = ctx.created.oscillators.length;

  await audio.suspend();
  assert.equal(ctx.state, 'suspended');
  assert.equal(audio.musicPlaying, false);
  assert.equal(audio._musicTimer, null);
  assert.equal(audio._musicVoices.size, 0);

  // No scheduling while suspended.
  ctx.advance(2.0);
  await delay(120);
  assert.equal(ctx.created.oscillators.length, before);
  assert.equal(ctx.activeOscillators().length, 0);

  assert.equal(await audio.resume(), true);
  assert.equal(ctx.state, 'running');
  assert.equal(audio.unlocked, true);
  assert.equal(audio.musicPlaying, true);
  assert.ok(ctx.created.oscillators.length > before, 'music restarts on resume');
  const restarted = ctx.created.oscillators.slice(before);
  assert.ok(Math.abs(restarted[0].startTime - (ctx.currentTime + 0.12)) < 1e-9);

  // suspend()/resume() are idempotent and safe before unlock.
  const fresh = makeAudio();
  await fresh.suspend();
  assert.equal(await fresh.resume(), false);
  assert.equal(MockAudioContext.instances.length, 1, 'resume() must never create a context');
});

test('muting stops music instantly; unmuting restarts it only if it was wanted', async () => {
  const { audio, ctx } = await unlockMock();
  await audio.startMusic();
  advanceMusic(audio, ctx, 2.0);
  const beforeMute = ctx.created.oscillators.length;

  audio.setMuted(true);
  assert.equal(audio.muted, true);
  assert.equal(audio.musicPlaying, false);
  assert.equal(audio._master.gain.value, 0, 'master gain should be ~0 when muted');
  assert.equal(audio._musicTimer, null);
  assert.equal(audio._musicVoices.size, 0);
  assert.equal(audio._musicWanted, true, 'music intent is remembered across mute');
  assert.equal(globalThis.localStorage.getItem(STORAGE_KEY), 'off');

  ctx.advance(3.0);
  await delay(160);
  assert.equal(ctx.created.oscillators.length, beforeMute, 'muted music must stay silent');
  assert.equal(ctx.activeOscillators().length, 0);

  // Unmute: master restored and the waltz resumes because it was wanted.
  audio.setMuted(false);
  assert.equal(audio.muted, false);
  assert.ok(Math.abs(audio._master.gain.value - 0.18) < 1e-9);
  assert.equal(globalThis.localStorage.getItem(STORAGE_KEY), 'on');
  assert.equal(audio.musicPlaying, true);
  advanceMusic(audio, ctx, 2.0);
  assert.ok(ctx.created.oscillators.length > beforeMute, 'music should resume after unmute');

  // If the user explicitly stopped the music, unmuting must not bring it back.
  audio.stopMusic();
  audio.setMuted(true);
  audio.setMuted(false);
  assert.equal(audio.musicPlaying, false);
  assert.equal(audio._musicWanted, false);
  const stalled = ctx.created.oscillators.length;
  ctx.advance(2.0);
  await delay(160);
  assert.equal(ctx.created.oscillators.length, stalled);
});

test('dispose closes the context, clears timers and makes the instance inert', async () => {
  const { audio, ctx } = await unlockMock();
  await audio.startMusic();
  ctx.advance(1.0);
  await delay(160);
  const scheduled = ctx.created.oscillators.length;

  await audio.dispose();
  assert.equal(ctx.state, 'closed');
  assert.equal(ctx.closeCalls, 1);
  assert.equal(audio.unlocked, false);
  assert.equal(audio.musicPlaying, false);
  assert.equal(audio._ctx, null);
  assert.equal(audio._musicTimer, null);
  assert.equal(audio._musicVoices.size, 0);

  ctx.advance(5.0);
  await delay(160);
  assert.equal(ctx.created.oscillators.length, scheduled, 'no scheduling after dispose');
  assert.equal(await audio.startMusic(), false);
  assert.equal(await audio.unlock(), false);
  assert.equal(await audio.resume(), false);
  audio.chime(2);
  audio.sparkle();
  audio.bell();
  audio.stopMusic();
  await audio.suspend();
  assert.equal(ctx.created.oscillators.length, scheduled, 'no effects after dispose');
  assert.equal(ctx.created.sources.length, 0);

  // Idempotent, and preferences can still be persisted.
  await audio.dispose();
  assert.equal(ctx.closeCalls, 1);
  audio.setMuted(true);
  assert.equal(audio.muted, true);
  assert.equal(globalThis.localStorage.getItem(STORAGE_KEY), 'off');
});

// ---------------------------------------------------------------------------
// Mock Web Audio: one-shot effects
// ---------------------------------------------------------------------------

test('one-shots never create an AudioContext and are silent before unlock', async () => {
  setGlobal('AudioContext', MockAudioContext);
  const audio = makeAudio();

  audio.chime(0);
  audio.chime(6);
  audio.sparkle();
  audio.wish();
  audio.heart();
  audio.storm();
  audio.bell();
  audio.letter();
  audio.uiClick();
  await delay(20);

  assert.equal(MockAudioContext.instances.length, 0);
  assert.equal(audio._ctx, null);
  assert.equal(audio.unlocked, false);
  assert.equal(audio.musicPlaying, false);
});

test('chime maps indices 0-6 to the pentatonic music-box scale and clamps safely', async () => {
  const { audio, ctx } = await unlockMock();
  const createdBefore = () => ctx.created.oscillators.length;
  const firstNew = (before) => ctx.created.oscillators[before];

  for (let index = 0; index < CHIME_NOTES.length; index++) {
    const before = createdBefore();
    audio.chime(index);
    const fresh = ctx.created.oscillators.slice(before);
    assert.equal(fresh.length, 4, 'chime is a four-partial music-box note');
    const expected = midiToFrequency(CHIME_NOTES[index]);
    assert.ok(Math.abs(fresh[0].frequency.value - expected) < 1e-6, `chime(${index}) fundamental`);
    assert.equal(fresh[0].type, 'sine');
    for (const osc of fresh) {
      assert.ok(osc.started);
      assert.ok(osc.startTime >= ctx.currentTime);
      assert.ok(osc.stopTime > osc.startTime);
    }
  }

  // Out-of-range / non-numeric indices clamp instead of throwing.
  const clampCases = [
    [-10, CHIME_NOTES[0]],
    [99, CHIME_NOTES[6]],
    [2.4, CHIME_NOTES[2]],
    ['3', CHIME_NOTES[3]],
    ['nope', CHIME_NOTES[0]],
    [undefined, CHIME_NOTES[0]],
    [NaN, CHIME_NOTES[0]],
  ];
  for (const [input, expectedMidi] of clampCases) {
    const before = createdBefore();
    audio.chime(input);
    const osc = firstNew(before);
    assert.ok(osc, `chime(${String(input)}) should produce a note`);
    assert.ok(Math.abs(osc.frequency.value - midiToFrequency(expectedMidi)) < 1e-6);
  }
});

test('every one-shot effect builds gentle audio nodes routed to the fx bus', async () => {
  const cases = [
    { name: 'chime', run: (a) => a.chime(3), minOsc: 4, minSources: 0 },
    { name: 'sparkle', run: (a) => a.sparkle(), minOsc: 24, minSources: 1 },
    { name: 'wish', run: (a) => a.wish(), minOsc: 18, minSources: 1 },
    { name: 'heart', run: (a) => a.heart(), minOsc: 10, minSources: 0 },
    { name: 'storm', run: (a) => a.storm(), minOsc: 1, minSources: 2 },
    { name: 'bell', run: (a) => a.bell(), minOsc: 10, minSources: 0 },
    { name: 'letter', run: (a) => a.letter(), minOsc: 17, minSources: 2 },
    { name: 'uiClick', run: (a) => a.uiClick(), minOsc: 1, minSources: 1 },
  ];

  for (const entry of cases) {
    // Fresh engine per effect so counts are exact and independent.
    MockAudioContext.instances = [];
    const { audio, ctx } = await unlockMock();
    const fxBus = audio._fxBus;
    const beforeOsc = ctx.created.oscillators.length;
    const beforeSources = ctx.created.sources.length;
    const beforeGains = ctx.created.gains.length;
    const beforeOscSet = new Set(ctx.created.oscillators);
    const beforeSourceSet = new Set(ctx.created.sources);

    assert.doesNotThrow(() => entry.run(audio), `${entry.name} should not throw`);

    const newOscs = ctx.created.oscillators.filter((o) => !beforeOscSet.has(o));
    const newSources = ctx.created.sources.filter((s) => !beforeSourceSet.has(s));
    assert.ok(
      newOscs.length >= entry.minOsc,
      `${entry.name}: expected >= ${entry.minOsc} oscillators, got ${newOscs.length}`,
    );
    assert.equal(newOscs.length, ctx.created.oscillators.length - beforeOsc);
    assert.ok(
      newSources.length >= entry.minSources,
      `${entry.name}: expected >= ${entry.minSources} noise sources, got ${newSources.length}`,
    );
    assert.equal(newSources.length, ctx.created.sources.length - beforeSources);
    assert.ok(ctx.created.gains.length > beforeGains, `${entry.name} should create envelope gains`);

    // Every scheduled source starts in the future (or right now), never in the past.
    for (const osc of newOscs) {
      assert.ok(osc.started, `${entry.name}: oscillator must be started`);
      assert.ok(osc.startTime >= ctx.currentTime - 1e-9);
      assert.ok(osc.stopTime !== null && osc.stopTime > osc.startTime, `${entry.name}: oscillator must stop`);
      assert.ok(Number.isFinite(osc.frequency.value) && osc.frequency.value > 20);
    }
    for (const src of newSources) {
      assert.ok(src.started, `${entry.name}: noise source must be started`);
      assert.ok(src.buffer && src.buffer.length > 0);
      assert.ok(src.loop === true);
      assert.ok(src.stopTime !== null && src.stopTime > src.startTime);
    }

    // Effects feed the dedicated fx bus (which feeds master), never destination directly.
    assert.ok(fxBus.connections.has(audio._master));
    // Storm/letter/uiClick use shaped noise through biquad filters.
    if (entry.minSources > 0) {
      assert.ok(ctx.created.filters.length > 0, `${entry.name} should use a filter for its noise`);
    }

    await audio.dispose();
  }
});

test('muted one-shots are silent and do not schedule nodes', async () => {
  const { audio, ctx } = await unlockMock();
  const resumesBefore = ctx.resumeCalls;
  audio.setMuted(true);
  const beforeOsc = ctx.created.oscillators.length;
  const beforeSources = ctx.created.sources.length;

  audio.chime(0);
  audio.sparkle();
  audio.wish();
  audio.heart();
  audio.storm();
  audio.bell();
  audio.letter();
  audio.uiClick();
  await delay(10);

  assert.equal(ctx.created.oscillators.length, beforeOsc);
  assert.equal(ctx.created.sources.length, beforeSources);
  assert.equal(ctx.resumeCalls, resumesBefore, 'muted effects must not resume the context');
});

test('a one-shot auto-resumes an existing suspended context, but not a blocked one', async () => {
  const { audio, ctx } = await unlockMock();
  await audio.suspend();
  assert.equal(ctx.state, 'suspended');
  const before = ctx.created.oscillators.length;

  audio.chime(0);
  await delay(20);
  assert.equal(ctx.state, 'running', 'existing context is resumed for the effect');
  assert.equal(audio.unlocked, true);
  assert.equal(ctx.created.oscillators.length, before + 4);
  assert.equal(audio.musicPlaying, false, 'one-shots never start the music by themselves');

  // Blocked resume: the effect is dropped silently, with no unhandled rejection.
  ctx.rejectResume = true;
  await audio.suspend();
  const beforeBlocked = ctx.created.oscillators.length;
  audio.sparkle();
  await delay(20);
  assert.equal(ctx.state, 'suspended');
  assert.equal(ctx.created.oscillators.length, beforeBlocked);
});

test('one-shot failures are contained and missing filters degrade quietly', async () => {
  const { audio, ctx } = await unlockMock();

  // Simulate a node-creation failure mid-effect: the call itself must not throw.
  const realCreateGain = ctx.createGain.bind(ctx);
  ctx.createGain = () => {
    throw new Error('node budget exhausted');
  };
  for (const run of [
    () => audio.chime(0),
    () => audio.sparkle(),
    () => audio.wish(),
    () => audio.heart(),
    () => audio.bell(),
    () => audio.letter(),
    () => audio.uiClick(),
  ]) {
    assert.doesNotThrow(run);
  }
  ctx.createGain = realCreateGain;

  // Without BiquadFilterNode support the noise layers are skipped, but the
  // tonal part of each effect still plays instead of emitting raw white noise.
  ctx.createBiquadFilter = undefined;
  const before = ctx.created.oscillators.length;
  assert.doesNotThrow(() => audio.storm());
  assert.ok(ctx.created.oscillators.length > before, 'storm keeps its soft low body');
  assert.equal(ctx.created.sources.length, 0, 'unfiltered noise must not be scheduled');
  ctx.createBiquadFilter = MockAudioContext.prototype.createBiquadFilter;
});

test('runs dry when ConvolverNode / noise buffers are unavailable', async () => {
  class DryAudioContext extends MockAudioContext {
    createConvolver = undefined;
    createBufferSource = undefined;
  }
  DryAudioContext.prototype.createBufferSource = undefined;
  setGlobal('AudioContext', DryAudioContext);
  const audio = makeAudio();
  assert.equal(await audio.unlock(), true);
  const ctx = MockAudioContext.instances.at(-1);
  assert.equal(audio._reverb, null);
  assert.equal(audio._reverbWet, null);

  // Music still schedules through the dry master path.
  assert.equal(await audio.startMusic(), true);
  advanceMusic(audio, ctx, 1.0);
  assert.ok(ctx.created.oscillators.length > 0);

  // Tonal effects work; noise-based ones quietly do nothing extra.
  audio.stopMusic();
  const oscBefore = ctx.created.oscillators.length;
  audio.chime(1);
  assert.equal(ctx.created.oscillators.length, oscBefore + 4);
  assert.doesNotThrow(() => audio.storm());
  assert.doesNotThrow(() => audio.letter());
  assert.equal(ctx.created.sources.length, 0);
});
