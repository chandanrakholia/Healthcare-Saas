/**
 * Joins class names, filtering out falsy values.
 * Lightweight alternative to clsx for CSS Modules usage.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
