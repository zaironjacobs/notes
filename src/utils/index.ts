/**
 * Check if a string is a number.
 */
export function isNumber(value: string): boolean {
    if (value.trim() === '') return false
    return !Number.isNaN(Number(value))
}
