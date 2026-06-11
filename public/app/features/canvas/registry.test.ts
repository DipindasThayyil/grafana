import { canvasElementRegistry, DEFAULT_CANVAS_ELEMENT_CONFIG, defaultElementItems, advancedElementItems } from './registry';

describe('canvas registry', () => {
  describe('DEFAULT_CANVAS_ELEMENT_CONFIG', () => {
    it('should have metric-value as the default type', () => {
      expect(DEFAULT_CANVAS_ELEMENT_CONFIG.type).toBe('metric-value');
    });

    it('should have a name set', () => {
      expect(DEFAULT_CANVAS_ELEMENT_CONFIG.name).toBe('Element 1');
    });

    it('should have placement defined', () => {
      expect(DEFAULT_CANVAS_ELEMENT_CONFIG.placement).toBeDefined();
    });
  });

  describe('defaultElementItems', () => {
    it('should contain expected number of items', () => {
      expect(defaultElementItems.length).toBe(9);
    });

    it('should include metric-value as first item', () => {
      expect(defaultElementItems[0].id).toBe('metric-value');
    });

    it('should include text element', () => {
      expect(defaultElementItems.some((item) => item.id === 'text')).toBe(true);
    });

    it('should include shape elements', () => {
      const ids = defaultElementItems.map((item) => item.id);
      expect(ids).toContain('ellipse');
      expect(ids).toContain('rectangle');
      expect(ids).toContain('triangle');
      expect(ids).toContain('cloud');
      expect(ids).toContain('parallelogram');
    });

    it('should include icon element', () => {
      expect(defaultElementItems.some((item) => item.id === 'icon')).toBe(true);
    });

    it('should include server element', () => {
      expect(defaultElementItems.some((item) => item.id === 'server')).toBe(true);
    });
  });

  describe('advancedElementItems', () => {
    it('should contain expected number of items', () => {
      expect(advancedElementItems.length).toBe(5);
    });

    it('should include button element', () => {
      expect(advancedElementItems.some((item) => item.id === 'button')).toBe(true);
    });

    it('should include windTurbine element', () => {
      expect(advancedElementItems.some((item) => item.id === 'windTurbine')).toBe(true);
    });

    it('should include drone elements', () => {
      const ids = advancedElementItems.map((item) => item.id);
      expect(ids).toContain('droneTop');
      expect(ids).toContain('droneFront');
      expect(ids).toContain('droneSide');
    });
  });

  describe('canvasElementRegistry', () => {
    it('should contain all default and advanced items', () => {
      const allItems = canvasElementRegistry.list();
      expect(allItems.length).toBe(defaultElementItems.length + advancedElementItems.length);
    });

    it('should be able to get an element by id', () => {
      const metricValue = canvasElementRegistry.getIfExists('metric-value');
      expect(metricValue).toBeDefined();
      expect(metricValue?.id).toBe('metric-value');
    });

    it('should return undefined for non-existent element', () => {
      const nonExistent = canvasElementRegistry.getIfExists('non-existent-element');
      expect(nonExistent).toBeUndefined();
    });

    it('every element should have a display component', () => {
      const allItems = canvasElementRegistry.list();
      allItems.forEach((item) => {
        expect(item.display).toBeDefined();
      });
    });

    it('every element should have getNewOptions function', () => {
      const allItems = canvasElementRegistry.list();
      allItems.forEach((item) => {
        expect(typeof item.getNewOptions).toBe('function');
      });
    });
  });
});
