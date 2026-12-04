import {captionPosition} from './caption-position.js';
export const CAPTION_SLOTS = ['top','bottom','third','fourth'];
export function templateLayout(value = {}) {
  if (!value || typeof value !== 'object') throw Error('מבנה כיתוב לא תקין.');
  const slots = value.slots ?? 2;
  if (!Number.isInteger(slots) || slots < 1 || slots > 4) throw Error('יש לבחור בין כיתוב אחד לארבעה.');
  const layout = {slots};
  // Keep the two original positions for compatibility with existing packs.
  for (const slot of CAPTION_SLOTS.slice(0,Math.max(2,slots))) layout[slot+'Position']=captionPosition(value[slot+'Position'],slot);
  return layout;
}
