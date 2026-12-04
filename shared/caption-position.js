export const DEFAULT_POSITIONS = Object.freeze({
  top: Object.freeze({x: 50, y: 10}),
  bottom: Object.freeze({x: 50, y: 90}),
  third: Object.freeze({x: 50, y: 36}),
  fourth: Object.freeze({x: 50, y: 64}),
});

export function captionPosition(value, slot) {
  if (value === undefined) return {...DEFAULT_POSITIONS[slot]};
  if (!value || !['x', 'y'].every(axis => Number.isInteger(value[axis]) && value[axis] >= 0 && value[axis] <= 100)) {
    throw new Error('מיקום הכיתוב לא תקין.');
  }
  return {x: value.x, y: value.y};
}
