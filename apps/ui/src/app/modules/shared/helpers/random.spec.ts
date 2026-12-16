import { random, randomIndex } from './random';

describe('random helpers', () => {
  afterEach(() => jest.restoreAllMocks());

  describe('randomIndex', () => {
    it('should return an index within the given length', () => {
      for (let i = 0; i < 50; i++) {
        const index = randomIndex(5);
        expect(Number.isInteger(index)).toBe(true);
        expect(index).toBeGreaterThanOrEqual(0);
        expect(index).toBeLessThan(5);
      }
    });

    it('should map Math.random to an index', () => {
      jest.spyOn(Math, 'random').mockReturnValue(0.99);
      expect(randomIndex(4)).toBe(3);
    });
  });

  describe('random', () => {
    it('should return an element of the list', () => {
      jest.spyOn(Math, 'random').mockReturnValue(0.5);
      expect(random(['a', 'b', 'c', 'd'])).toBe('c');
    });

    it('should return undefined for an empty list', () => {
      expect(random([])).toBeUndefined();
    });
  });
});
