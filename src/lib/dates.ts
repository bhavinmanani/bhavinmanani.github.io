/**
 * Date formatting for the timeline (docs/06 §3): EN "Oct 2025 – present", DE "10/2025 – heute".
 * Values are "YYYY" or "YYYY-MM"; placeholders ("TODO: …") are passed through unchanged.
 */
import type { Lang } from '../i18n/utils';
import { PLACEHOLDER } from './placeholder';

// Fixed names: identical output on every build machine, independent of ICU data.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const isPlaceholder = (value: string) => value.startsWith(PLACEHOLDER);

export function formatMonth(value: string, lang: Lang): string {
  if (isPlaceholder(value)) return value;
  const [year, month] = value.split('-');
  if (!month) return year ?? value;
  if (lang === 'de') return `${month}/${year}`;
  return `${MONTHS[Number(month) - 1] ?? month} ${year}`;
}

/** A machine-readable value for <time datetime>, or undefined for placeholders. */
export const isoDate = (value: string): string | undefined =>
  isPlaceholder(value) ? undefined : value;
