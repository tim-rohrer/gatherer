// Pure helper functions for testing

/**
 * Creates a delay for async testing
 */
export const delay = (ms: number): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms))

/**
 * Creates a mock function that returns a specific value
 */
export const createMockFn =
  <T>(returnValue: T) =>
  () =>
    returnValue

/**
 * Deep clones an object to avoid mutation in tests
 */
export const deepClone = <T>(obj: T): T => JSON.parse(JSON.stringify(obj))
