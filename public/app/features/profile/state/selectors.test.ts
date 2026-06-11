import { type UserState, initialUserState } from './reducers';
import { getTimeZone, getFiscalYearStartMonth } from './selectors';

describe('profile selectors', () => {
  describe('getTimeZone', () => {
    it('should return the time zone from state', () => {
      const state: UserState = { ...initialUserState, timeZone: 'America/New_York' };
      expect(getTimeZone(state)).toBe('America/New_York');
    });

    it('should return the default time zone when not set', () => {
      const state: UserState = { ...initialUserState, timeZone: '' };
      expect(getTimeZone(state)).toBe('');
    });

    it('should return browser timezone value', () => {
      const state: UserState = { ...initialUserState, timeZone: 'browser' };
      expect(getTimeZone(state)).toBe('browser');
    });

    it('should return UTC timezone', () => {
      const state: UserState = { ...initialUserState, timeZone: 'utc' };
      expect(getTimeZone(state)).toBe('utc');
    });
  });

  describe('getFiscalYearStartMonth', () => {
    it('should return 0 for default state', () => {
      const state: UserState = { ...initialUserState, fiscalYearStartMonth: 0 };
      expect(getFiscalYearStartMonth(state)).toBe(0);
    });

    it('should return the configured fiscal year start month', () => {
      const state: UserState = { ...initialUserState, fiscalYearStartMonth: 6 };
      expect(getFiscalYearStartMonth(state)).toBe(6);
    });

    it('should return January (1) fiscal year start', () => {
      const state: UserState = { ...initialUserState, fiscalYearStartMonth: 1 };
      expect(getFiscalYearStartMonth(state)).toBe(1);
    });

    it('should return December (12) fiscal year start', () => {
      const state: UserState = { ...initialUserState, fiscalYearStartMonth: 12 };
      expect(getFiscalYearStartMonth(state)).toBe(12);
    });
  });
});
