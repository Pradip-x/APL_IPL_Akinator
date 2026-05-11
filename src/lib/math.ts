export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

export const sum = (values: number[]): number => values.reduce((total, value) => total + value, 0);

export const normalizeDistribution = <T extends string>(
  distribution: Record<T, number>,
  floor = 0
): Record<T, number> => {
  const entries = Object.entries(distribution) as Array<[T, number]>;
  const flooredEntries = entries.map(([key, value]) => [key, Math.max(value, floor)] as const);
  const total = sum(flooredEntries.map(([, value]) => value));

  return flooredEntries.reduce<Record<T, number>>((normalized, [key, value]) => {
    normalized[key] = total === 0 ? 0 : value / total;
    return normalized;
  }, {} as Record<T, number>);
};

export const shannonEntropy = (distribution: number[]): number =>
  distribution.reduce((entropy, probability) => {
    if (probability <= 0) {
      return entropy;
    }

    return entropy - probability * Math.log2(probability);
  }, 0);

export const average = (values: number[]): number => (values.length === 0 ? 0 : sum(values) / values.length);

