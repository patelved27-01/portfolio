export const DEFAULT_SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

interface LockPointsConfig {
  start: number;
  spread: number;
}

interface ScrambleFrameConfig {
  nodes: Array<HTMLSpanElement | null>;
  text: string;
  progress: number;
  lockPoints: number[];
  locked: boolean[];
  lastSwitch: number[];
  now: number;
  chars: string;
  switchMinMs?: number;
  switchMaxMs?: number;
  glitch?: boolean;
}

export const randomChar = (chars: string) => {
  const index = Math.floor(Math.random() * chars.length);
  return chars[index];
};

export const createLockPoints = (text: string, config: LockPointsConfig) => {
  const points = new Array<number>(text.length).fill(1);
  const nonSpaceIndices = text
    .split('')
    .map((char, index) => ({ char, index }))
    .filter((item) => item.char !== ' ')
    .map((item) => item.index);

  const count = nonSpaceIndices.length;
  if (count === 0) {
    return points;
  }

  const step = count > 1 ? config.spread / (count - 1) : 0;
  nonSpaceIndices.forEach((index, order) => {
    points[index] = Math.min(0.98, config.start + step * order);
  });

  return points;
};

export const resetNodes = (nodes: Array<HTMLSpanElement | null>, text: string) => {
  text.split('').forEach((char, index) => {
    const node = nodes[index];
    if (!node) {
      return;
    }

    node.textContent = char === ' ' ? '\u00A0' : char;
    node.style.opacity = '1';
    node.style.transform = 'translate3d(0, 0, 0)';
  });
};

export const runScrambleFrame = ({
  nodes,
  text,
  progress,
  lockPoints,
  locked,
  lastSwitch,
  now,
  chars,
  switchMinMs = 16,
  switchMaxMs = 56,
  glitch = false,
}: ScrambleFrameConfig) => {
  text.split('').forEach((char, index) => {
    if (char === ' ' || locked[index]) {
      return;
    }

    const node = nodes[index];
    if (!node) {
      return;
    }

    if (progress >= lockPoints[index]) {
      node.textContent = char;
      node.style.opacity = '1';
      node.style.transform = 'translate3d(0, 0, 0)';
      locked[index] = true;
      return;
    }

    const normalized = Math.min(progress / Math.max(lockPoints[index], 0.001), 1);
    const switchInterval = switchMinMs + (switchMaxMs - switchMinMs) * normalized;

    if (now - lastSwitch[index] >= switchInterval) {
      lastSwitch[index] = now;
      node.textContent = randomChar(chars);

      if (glitch) {
        node.style.opacity = `${0.72 + Math.random() * 0.28}`;
        const x = (Math.random() - 0.5) * 1.1;
        const y = (Math.random() - 0.5) * 0.9;
        node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      } else {
        node.style.opacity = '1';
      }
    }
  });
};
