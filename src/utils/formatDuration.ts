export function formatDecimalHours(value: number): string {
  if (!Number.isFinite(value)) return "-";

  const absolute = Math.abs(value);
  const hours = Math.floor(absolute);
  const minutes = Math.round((absolute - hours) * 60);

  if (minutes === 60) {
    return `${hours + 1}h 0min`;
  }

  return `${hours}h ${minutes}min`;
}
