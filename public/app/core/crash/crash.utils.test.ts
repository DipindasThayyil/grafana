import { isChromePerformance, prepareContext } from './crash.utils';

describe('crash.utils', () => {
  describe('isChromePerformance', () => {
    it('should return false for null', () => {
      expect(isChromePerformance(null)).toBe(false);
    });

    it('should return false for undefined', () => {
      expect(isChromePerformance(undefined)).toBe(false);
    });

    it('should return false for non-object', () => {
      expect(isChromePerformance('string')).toBe(false);
      expect(isChromePerformance(42)).toBe(false);
    });

    it('should return false for object without memory property', () => {
      expect(isChromePerformance({})).toBe(false);
    });

    it('should return false for object with invalid memory', () => {
      expect(isChromePerformance({ memory: null })).toBe(false);
      expect(isChromePerformance({ memory: 'invalid' })).toBe(false);
      expect(isChromePerformance({ memory: {} })).toBe(false);
    });

    it('should return false for memory missing required properties', () => {
      expect(isChromePerformance({ memory: { totalJSHeapSize: 100 } })).toBe(false);
      expect(isChromePerformance({ memory: { totalJSHeapSize: 100, usedJSHeapSize: 50 } })).toBe(false);
    });

    it('should return true for valid ChromePerformance object', () => {
      const validPerformance = {
        memory: {
          totalJSHeapSize: 100000,
          usedJSHeapSize: 50000,
          jsHeapSizeLimit: 200000,
        },
      };
      expect(isChromePerformance(validPerformance)).toBe(true);
    });
  });

  describe('prepareContext', () => {
    it('should flatten a simple object with string values', () => {
      const result = prepareContext({ message: 'error occurred' });
      expect(result).toEqual({ crash_message: 'error occurred' });
    });

    it('should convert integer numbers to strings', () => {
      const result = prepareContext({ count: 42 });
      expect(result).toEqual({ crash_count: '42' });
    });

    it('should format floating point numbers to 4 decimal places', () => {
      const result = prepareContext({ ratio: 3.14159 });
      expect(result).toEqual({ crash_ratio: '3.1416' });
    });

    it('should flatten nested objects with underscore separators', () => {
      const result = prepareContext({
        memory: {
          used: 1024,
          total: 2048,
        },
      });
      expect(result).toEqual({
        crash_memory_used: '1024',
        crash_memory_total: '2048',
      });
    });

    it('should handle deeply nested objects', () => {
      const result = prepareContext({
        level1: {
          level2: {
            value: 'deep',
          },
        },
      });
      expect(result).toEqual({ crash_level1_level2_value: 'deep' });
    });

    it('should throw an error for array values', () => {
      expect(() => prepareContext({ items: [1, 2, 3] } as object)).toThrow('Array values are not supported.');
    });

    it('should handle mixed types in nested objects', () => {
      const result = prepareContext({
        name: 'test',
        details: {
          count: 5,
          ratio: 0.1234,
          message: 'info',
        },
      });
      expect(result).toEqual({
        crash_name: 'test',
        crash_details_count: '5',
        crash_details_ratio: '0.1234',
        crash_details_message: 'info',
      });
    });

    it('should return empty object for empty input', () => {
      const result = prepareContext({});
      expect(result).toEqual({});
    });

    it('should ignore null nested values', () => {
      const result = prepareContext({ value: null } as unknown as object);
      expect(result).toEqual({});
    });
  });
});
