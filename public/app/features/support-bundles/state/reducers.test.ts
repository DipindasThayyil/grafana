import { type SupportBundlesState, type SupportBundle, type SupportBundleCollector } from 'app/types/supportBundles';

import supportBundlesReducers, {
  supportBundlesLoaded,
  fetchBegin,
  fetchEnd,
  supportBundleCollectorsLoaded,
  collectorsFetchBegin,
  collectorsFetchEnd,
  setLoadBundleError,
  setCreateBundleError,
} from './reducers';

const supportBundlesReducer = supportBundlesReducers.supportBundles;

const makeInitialState = (): SupportBundlesState => ({
  supportBundles: [],
  isLoading: false,
  supportBundleCollectors: [],
  createBundlePageLoading: false,
  loadBundlesError: '',
  createBundleError: '',
});

const makeSupportBundle = (overrides?: Partial<SupportBundle>): SupportBundle => ({
  uid: 'bundle-1',
  state: 'complete',
  creator: 'admin',
  createdAt: 1609470000,
  expiresAt: 1609556400,
  ...overrides,
});

const makeCollector = (overrides?: Partial<SupportBundleCollector>): SupportBundleCollector => ({
  uid: 'collector-1',
  displayName: 'Basic',
  description: 'Basic information',
  includedByDefault: true,
  default: true,
  ...overrides,
});

describe('supportBundlesReducer', () => {
  describe('fetchBegin', () => {
    it('should set isLoading to true', () => {
      const state = makeInitialState();
      const result = supportBundlesReducer(state, fetchBegin());
      expect(result.isLoading).toBe(true);
    });
  });

  describe('fetchEnd', () => {
    it('should set isLoading to false', () => {
      const state = { ...makeInitialState(), isLoading: true };
      const result = supportBundlesReducer(state, fetchEnd());
      expect(result.isLoading).toBe(false);
    });
  });

  describe('supportBundlesLoaded', () => {
    it('should set bundles and clear loading', () => {
      const bundles = [makeSupportBundle(), makeSupportBundle({ uid: 'bundle-2', state: 'pending' })];
      const state = { ...makeInitialState(), isLoading: true };
      const result = supportBundlesReducer(state, supportBundlesLoaded(bundles));

      expect(result.supportBundles).toEqual(bundles);
      expect(result.isLoading).toBe(false);
    });

    it('should replace existing bundles', () => {
      const oldBundles = [makeSupportBundle({ uid: 'old' })];
      const newBundles = [makeSupportBundle({ uid: 'new' })];
      const state = { ...makeInitialState(), supportBundles: oldBundles };
      const result = supportBundlesReducer(state, supportBundlesLoaded(newBundles));

      expect(result.supportBundles).toEqual(newBundles);
    });
  });

  describe('collectorsFetchBegin', () => {
    it('should set createBundlePageLoading to true', () => {
      const state = makeInitialState();
      const result = supportBundlesReducer(state, collectorsFetchBegin());
      expect(result.createBundlePageLoading).toBe(true);
    });
  });

  describe('collectorsFetchEnd', () => {
    it('should set createBundlePageLoading to false', () => {
      const state = { ...makeInitialState(), createBundlePageLoading: true };
      const result = supportBundlesReducer(state, collectorsFetchEnd());
      expect(result.createBundlePageLoading).toBe(false);
    });
  });

  describe('supportBundleCollectorsLoaded', () => {
    it('should set collectors and clear loading', () => {
      const collectors = [makeCollector(), makeCollector({ uid: 'collector-2', displayName: 'Logs' })];
      const state = { ...makeInitialState(), createBundlePageLoading: true };
      const result = supportBundlesReducer(state, supportBundleCollectorsLoaded(collectors));

      expect(result.supportBundleCollectors).toEqual(collectors);
      expect(result.createBundlePageLoading).toBe(false);
    });
  });

  describe('setLoadBundleError', () => {
    it('should set error and clear collectors', () => {
      const collectors = [makeCollector()];
      const state = { ...makeInitialState(), supportBundleCollectors: collectors };
      const result = supportBundlesReducer(state, setLoadBundleError('Failed to load bundles'));

      expect(result.loadBundlesError).toBe('Failed to load bundles');
      expect(result.supportBundleCollectors).toEqual([]);
    });
  });

  describe('setCreateBundleError', () => {
    it('should set create bundle error', () => {
      const state = makeInitialState();
      const result = supportBundlesReducer(state, setCreateBundleError('Failed to create bundle'));

      expect(result.createBundleError).toBe('Failed to create bundle');
    });

    it('should preserve other state when setting error', () => {
      const bundles = [makeSupportBundle()];
      const state = { ...makeInitialState(), supportBundles: bundles, isLoading: false };
      const result = supportBundlesReducer(state, setCreateBundleError('Error'));

      expect(result.supportBundles).toEqual(bundles);
      expect(result.isLoading).toBe(false);
    });
  });
});
