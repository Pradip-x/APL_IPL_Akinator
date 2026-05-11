const hashString = (input: string): number => {
  let hash = 2166136261;

  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
};

export const createSeed = (): number => Math.floor(Math.random() * 1_000_000_000);

export const seededUnit = (seed: number, value: string): number => {
  const hash = hashString(`${seed}:${value}`);
  return hash / 4294967295;
};

