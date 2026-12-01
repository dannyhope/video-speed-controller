/**
 * BDD-derived unit tests for the YouTube page contract alarm.
 */

const {
    vscIsYouTubeWatchPage,
    vscEvaluatePageContract
} = require('../../page-contract.js');

function makeDoc(hasPlayer, hasRightControls) {
    const right = hasRightControls ? { /* marker */ } : null;
    const player = hasPlayer
        ? {
            querySelector(sel) {
                if (sel === '.ytp-right-controls') return right;
                return null;
            }
        }
        : null;
    return {
        querySelector(sel) {
            if (sel === '.html5-video-player') return player;
            return null;
        }
    };
}

describe('Given a YouTube watch URL', () => {
    test('When the host and path look like watch, Then it is classified as a YouTube watch page', () => {
        expect(vscIsYouTubeWatchPage({ hostname: 'www.youtube.com', pathname: '/watch' })).toBe(true);
        expect(vscIsYouTubeWatchPage({ hostname: 'example.com', pathname: '/watch' })).toBe(false);
    });
});

describe('Given a YouTube watch page without the player shell', () => {
    test('When the contract is evaluated after load, Then it reports the missing HTML5 player', () => {
        const result = vscEvaluatePageContract(
            makeDoc(false, false),
            { hostname: 'www.youtube.com', pathname: '/watch' }
        );
        expect(result.ok).toBe(false);
        expect(result.failures.some((f) => f.id === 'youtube-html5-player')).toBe(true);
    });
});

describe('Given a YouTube watch page with player and right controls', () => {
    test('When the contract is evaluated, Then it passes', () => {
        const result = vscEvaluatePageContract(
            makeDoc(true, true),
            { hostname: 'www.youtube.com', pathname: '/watch' }
        );
        expect(result.ok).toBe(true);
        expect(result.failures).toEqual([]);
    });
});
