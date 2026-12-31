/**
 * Joins truthy class names into a single space-delimited string.
 */
export function cn(
  ...inputs: Array<string | undefined | null | false>
): string {
  return inputs.filter(Boolean).join(' ');
}
