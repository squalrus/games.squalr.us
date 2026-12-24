// The title screen's sounds, synthesized so there are no audio files to ship.
// Each schedule* function queues one sound on an audio context, starting at `at` seconds.

// A gain that snaps up to `level`, then dies away over `length` seconds.
function envelope(ctx, at, level, length) {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(level, at + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  gain.connect(ctx.destination);
  return gain;
}

function tone(ctx, at, { type = 'sine', from, to = from, level, length }) {
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(from, at);
  osc.frequency.exponentialRampToValueAtTime(to, at + length);
  osc.connect(envelope(ctx, at, level, length));
  osc.start(at);
  osc.stop(at + length);
}

function noise(ctx, at, { filter, freq, q = 1, level, length }) {
  const source = ctx.createBufferSource();
  source.buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
  const samples = source.buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const shape = ctx.createBiquadFilter();
  shape.type = filter;
  shape.frequency.value = freq;
  shape.Q.value = q;
  source.connect(shape);
  shape.connect(envelope(ctx, at, level, length));
  source.start(at);
}

// A brief clink at the slot, then the mechanism: a light "ka" and a heavy "chunk".
export function scheduleCoin(ctx, at) {
  tone(ctx, at, { from: 2650, level: 0.07, length: 0.09 });
  tone(ctx, at, { from: 4030, level: 0.04, length: 0.06 });

  const ka = at + 0.08;
  noise(ctx, ka, { filter: 'bandpass', freq: 1500, level: 0.5, length: 0.035 });
  tone(ctx, ka, { type: 'triangle', from: 330, to: 170, level: 0.3, length: 0.05 });

  const chunk = at + 0.2;
  noise(ctx, chunk, { filter: 'lowpass', freq: 850, level: 0.6, length: 0.09 });
  tone(ctx, chunk, { type: 'triangle', from: 160, to: 48, level: 0.6, length: 0.2 });
  // The coin door's sheet metal, ringing for a moment.
  tone(ctx, chunk, { from: 415, level: 0.09, length: 0.16 });
  tone(ctx, chunk, { from: 640, level: 0.05, length: 0.11 });
}

// Moving through the menu: one short blip.
export function scheduleMove(ctx, at) {
  tone(ctx, at, { type: 'square', from: 440, level: 0.06, length: 0.05 });
}

// Picking a game: three quick rising notes.
export function scheduleSelect(ctx, at) {
  [523, 784, 1047].forEach((from, i) => {
    tone(ctx, at + i * 0.07, { type: 'square', from, level: 0.07, length: i === 2 ? 0.2 : 0.08 });
  });
}

// What a squalrus says: a deep, gravelly walrus "hronk", then a bit of squirrel chatter.
export function scheduleSqualrus(ctx, at) {
  const pitch = 0.9 + Math.random() * 0.25; // never quite the same twice
  const length = 0.55;

  const voice = ctx.createOscillator();
  voice.type = 'sawtooth';
  voice.frequency.setValueAtTime(56 * pitch, at);
  voice.frequency.linearRampToValueAtTime(86 * pitch, at + 0.15);
  voice.frequency.linearRampToValueAtTime(42 * pitch, at + length);

  // The mouth opening and closing.
  const mouth = ctx.createBiquadFilter();
  mouth.type = 'lowpass';
  mouth.Q.value = 6;
  mouth.frequency.setValueAtTime(190, at);
  mouth.frequency.linearRampToValueAtTime(600, at + 0.18);
  mouth.frequency.linearRampToValueAtTime(180, at + length);

  // The gravel: a fast wobble in loudness.
  const gravel = ctx.createGain();
  gravel.gain.value = 0.7;
  const wobble = ctx.createOscillator();
  wobble.frequency.value = 23;
  const depth = ctx.createGain();
  depth.gain.value = 0.3;
  wobble.connect(depth);
  depth.connect(gravel.gain);

  const loudness = ctx.createGain();
  loudness.gain.setValueAtTime(0, at);
  loudness.gain.linearRampToValueAtTime(0.38, at + 0.06);
  loudness.gain.setValueAtTime(0.38, at + 0.33);
  loudness.gain.linearRampToValueAtTime(0, at + length);

  voice.connect(mouth);
  mouth.connect(gravel);
  gravel.connect(loudness);
  loudness.connect(ctx.destination);
  for (const osc of [voice, wobble]) {
    osc.start(at);
    osc.stop(at + length);
  }

  for (const delay of [0.6, 0.68, 0.76]) {
    tone(ctx, at + delay, { type: 'triangle', from: 2500 * pitch, to: 1500 * pitch, level: 0.13, length: 0.055 });
  }
}

let context;

function play(schedule) {
  // Browsers block sound until the visitor clicks or presses a key. Skip it rather than queue it for later.
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  context ||= new AudioContext();
  context.resume().then(() => schedule(context, context.currentTime)).catch(() => {});
}

export const playSqualrus = () => play(scheduleSqualrus);
export const playCoin = () => play(scheduleCoin);
export const playMove = () => play(scheduleMove);
export const playSelect = () => play(scheduleSelect);
