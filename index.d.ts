/**
 * Take an array and return all possible pairs
 * @param array - Array of items to pair
 * @returns Promise that resolves to an array of pairs
 */
export function pair(array: any[]): Promise<any[][]>;

/**
 * Remove self-pairings from an array of pairs (e.g., [A, A] )
 * @param pairs - Array of pairs to filter
 * @returns Promise that resolves to an array of pairs without self-pairings
 */
export function noSelf(pairs: any[]): Promise<any[][]>;

/**
 * Remove duplicate pairs from an array of pairs  (e.g., [A, B] and [A, B] will be reduced to [A, B] )
 * @param pairs - Array of pairs to filter
 * @returns Promise that resolves to an array of pairs without duplicates
 */
export function noDuplicates(pairs: any[]): Promise<any[][]>;

/**
 * Remove reverse pairs from an array of pairs (e.g., [A, B] and [B, A] will be reduced to [A, B] )
 * @param pairs - Array of pairs to filter
 * @returns Promise that resolves to an array of pairs without reverse pairs
 */
export function noReverse(pairs: any[]): Promise<any[][]>;

/**
 * Generate unique pairs from an array (e.g., [A, B] and [B, A] will be reduced to [A, B], and [A, A] will be removed)
 * @param array - Array of items to pair
 * @returns Promise that resolves to an array of unique pairs
 */
export function uniquePairs(array: any[]): Promise<any[][]>;
