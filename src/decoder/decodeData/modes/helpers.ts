export function characterCountSize(sizes: readonly [number, number, number], size: number): number {
  const countSize = sizes[size];
  if (countSize === undefined) {
    throw new Error(`Invalid QR version size bucket: ${size}`);
  }
  return countSize;
}
