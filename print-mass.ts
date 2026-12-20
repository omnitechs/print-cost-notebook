export function depositedMass(volume: number, density: number, skin?: number, percent?: number) {
  if (![volume, density].every((n) => Number.isFinite(n) && n > 0)) return null;
  const solid = volume * density;
  if (!Number.isFinite(solid) || solid <= 0) return null;
  if (skin === undefined && percent === undefined) return { solid, estimate: null };
  if (
    skin === undefined ||
    percent === undefined ||
    !Number.isFinite(skin) ||
    skin < 0 ||
    skin > volume ||
    !Number.isFinite(percent) ||
    percent < 0 ||
    percent > 100
  )
    return null;
  return { solid, estimate: (skin + (volume - skin) * (percent / 100)) * density };
}
