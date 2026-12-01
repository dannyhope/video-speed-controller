/**
 * BDD-derived unit tests for speed stepping and shortcut matching.
 * Scenarios: `_docs/spec.md` → Scenarios
 */

const {
    stepSpeedIndex,
    resetOrToggleIndex,
    matchesShortcut
} = require('../../speed-logic.js');
const { DEFAULT_SPEEDS } = require('../../constants.js');

describe('Given a sorted speed list', () => {
    const speeds = DEFAULT_SPEEDS;
    const normal = speeds.indexOf(1);

    test('When the user speeds up from 1×, Then the index moves to the next faster rate', () => {
        const next = stepSpeedIndex(normal, 1, speeds.length);
        expect(speeds[next]).toBeGreaterThan(1);
        expect(next).toBe(normal + 1);
    });

    test('When the user slows down from the slowest rate, Then the index stays at the floor', () => {
        expect(stepSpeedIndex(0, -1, speeds.length)).toBe(0);
    });

    test('When the user resets from a non-1× rate, Then the index returns to 1× and remembers the previous slot', () => {
        const from = normal + 2;
        const toggled = resetOrToggleIndex(from, from, normal);
        expect(toggled).toBe(normal);
        const back = resetOrToggleIndex(normal, from, normal);
        expect(back).toBe(from);
    });
});

describe('Given comma-separated shortcut settings', () => {
    test('When the pressed key is listed, Then it matches', () => {
        expect(matchesShortcut('d', 'd, =, +')).toBe(true);
        expect(matchesShortcut('=', 'd, =, +')).toBe(true);
    });

    test('When the pressed key is not listed, Then it does not match', () => {
        expect(matchesShortcut('x', 'd, a, s')).toBe(false);
    });
});
