import { expect, test } from 'vitest';
import { PROPERTIES } from '../src/data/properties';
import { filterProperties } from '../src/utils/filterProperties';
import { toggleId } from '../src/utils/toggleId';
import { isValidEmail } from '../src/utils/validation';

const base = { q: '', category: 'All', status: 'All', beds: 'Any', baths: 'Any', price: 'All', sort: 'featured' };

test('default filters keep every property', () => {
  expect(filterProperties(PROPERTIES, base)).toHaveLength(PROPERTIES.length);
});

test('sorts by price without changing the source', () => {
  const before = [...PROPERTIES];
  const prices = filterProperties(PROPERTIES, { ...base, sort: 'price-asc' }).map((p) => p.price);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
  expect(PROPERTIES).toEqual(before);
});

test('adds and removes a favorite', () => {
  expect(toggleId([], 'a')).toEqual(['a']);
  expect(toggleId(['a'], 'a')).toEqual([]);
});

test('checks email format', () => {
  expect(isValidEmail('name@example.com')).toBe(true);
  expect(isValidEmail('name@')).toBe(false);
});
