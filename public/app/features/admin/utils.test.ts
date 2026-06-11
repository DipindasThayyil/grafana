import { config } from '@grafana/runtime';

import { w3cStandardEmailValidator, highlightTrial } from './utils';

jest.mock('@grafana/runtime', () => ({
  config: {
    licenseInfo: {
      trialExpiry: 0,
    },
    featureToggles: {
      featureHighlights: false,
    },
  },
}));

describe('admin utils', () => {
  describe('w3cStandardEmailValidator', () => {
    it('should match valid email addresses', () => {
      expect(w3cStandardEmailValidator.test('user@example.com')).toBe(true);
      expect(w3cStandardEmailValidator.test('admin@grafana.org')).toBe(true);
      expect(w3cStandardEmailValidator.test('test.user@domain.co.uk')).toBe(true);
      expect(w3cStandardEmailValidator.test('user+tag@example.com')).toBe(true);
      expect(w3cStandardEmailValidator.test('user.name@sub.domain.com')).toBe(true);
    });

    it('should not match invalid email addresses', () => {
      expect(w3cStandardEmailValidator.test('')).toBe(false);
      expect(w3cStandardEmailValidator.test('not-an-email')).toBe(false);
      expect(w3cStandardEmailValidator.test('@domain.com')).toBe(false);
      expect(w3cStandardEmailValidator.test('user@')).toBe(false);
      expect(w3cStandardEmailValidator.test('user @domain.com')).toBe(false);
    });

    it('should match emails with special characters in local part', () => {
      expect(w3cStandardEmailValidator.test('user!name@example.com')).toBe(true);
      expect(w3cStandardEmailValidator.test('user#tag@example.com')).toBe(true);
      expect(w3cStandardEmailValidator.test('user$name@example.com')).toBe(true);
      expect(w3cStandardEmailValidator.test('user%name@example.com')).toBe(true);
      expect(w3cStandardEmailValidator.test('user&name@example.com')).toBe(true);
    });

    it('should match single character local parts', () => {
      expect(w3cStandardEmailValidator.test('a@b.com')).toBe(true);
    });
  });

  describe('highlightTrial', () => {
    it('should return falsy when trial expiry is 0', () => {
      config.licenseInfo!.trialExpiry = 0;
      config.featureToggles.featureHighlights = true;
      expect(highlightTrial()).toBeFalsy();
    });

    it('should return falsy when featureHighlights is disabled', () => {
      config.licenseInfo!.trialExpiry = Date.now() + 100000;
      config.featureToggles.featureHighlights = false;
      expect(highlightTrial()).toBeFalsy();
    });

    it('should return truthy when both trial is active and featureHighlights is enabled', () => {
      config.licenseInfo!.trialExpiry = Date.now() + 100000;
      config.featureToggles.featureHighlights = true;
      expect(highlightTrial()).toBeTruthy();
    });
  });
});
