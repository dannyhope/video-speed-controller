/**
 * BDD-derived unit tests for duplicate-install detection.
 * Scenarios: `_docs/spec.md` → Another install
 */

const {
    vscGetInstallId,
    vscIsForeignInstall,
    vscDuplicateInstallBannerText
} = require('../../duplicate-instance.js');

describe('Given one Video Speed Controller install open in two tabs on the same site', () => {
    test('When the peer announces the same install id, Then it is not treated as a foreign install', () => {
        expect(
            vscIsForeignInstall('abc123', { type: 'hello', id: 'tab-b', installId: 'abc123' })
        ).toBe(false);
    });
});

describe('Given two different installs of Video Speed Controller on the same site', () => {
    test('When the peer announces a different install id, Then it is treated as a foreign install', () => {
        expect(
            vscIsForeignInstall('store-id', {
                type: 'hello',
                id: 'other',
                installId: 'unpacked-id'
            })
        ).toBe(true);
    });

    test('When the banner is shown, Then the copy mentions another install not another tab', () => {
        const text = vscDuplicateInstallBannerText(1);
        expect(text).toMatch(/another install/i);
        expect(text).not.toMatch(/on this page/i);
        expect(text).toMatch(/extensions page/i);
    });
});

describe('Given incomplete peer messages', () => {
    test('When the peer has no install id, Then it is ignored so other tabs of a legacy build do not false-alarm', () => {
        expect(vscIsForeignInstall('abc123', { type: 'hello', id: 'x' })).toBe(false);
        expect(vscIsForeignInstall('abc123', null)).toBe(false);
        expect(vscIsForeignInstall(null, { installId: 'other' })).toBe(false);
    });
});

describe('Given a browser runtime', () => {
    test('When runtime.id is present, Then getInstallId returns it', () => {
        expect(vscGetInstallId({ id: 'ext-42' })).toBe('ext-42');
        expect(vscGetInstallId({})).toBe(null);
    });
});
