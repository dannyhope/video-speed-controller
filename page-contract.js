// Page structure contract for Video Speed Controller.
// Selectors the content script depends on live here — not as inline magic strings.

const VSC_PAGE_CONTRACT = {
    pluginName: 'Video Speed Controller',
    graceMs: 8000,
    youtubeHostPattern: /(^|\.)youtube\.com$/i,
    items: [
        {
            id: 'youtube-html5-player',
            label: 'YouTube HTML5 player shell',
            selector: '.html5-video-player',
            requiredOn: 'youtube-watch'
        },
        {
            id: 'youtube-right-controls',
            label: 'YouTube right-hand player controls',
            selector: '.ytp-right-controls',
            requiredOn: 'youtube-watch-with-player'
        },
        {
            id: 'html5-video',
            label: 'HTML5 video element',
            selector: 'video',
            requiredOn: 'any-video-page'
        }
    ]
};

function vscIsYouTubeWatchPage(locationLike = location) {
    try {
        const host = locationLike.hostname || '';
        if (!VSC_PAGE_CONTRACT.youtubeHostPattern.test(host)) return false;
        const path = locationLike.pathname || '';
        return path === '/watch' || path.startsWith('/watch');
    } catch (_) {
        return false;
    }
}

function vscEvaluatePageContract(doc = document, locationLike = location) {
    const failures = [];
    const isWatch = vscIsYouTubeWatchPage(locationLike);
    const player = doc.querySelector('.html5-video-player');

    if (isWatch && !player) {
        failures.push({
            id: 'youtube-html5-player',
            label: 'YouTube HTML5 player shell',
            selector: '.html5-video-player'
        });
    }

    if (isWatch && player && !player.querySelector('.ytp-right-controls')) {
        failures.push({
            id: 'youtube-right-controls',
            label: 'YouTube right-hand player controls',
            selector: '.ytp-right-controls'
        });
    }

    return {
        ok: failures.length === 0,
        failures,
        context: {
            isYouTubeWatch: isWatch,
            hasPlayer: !!player
        }
    };
}

const VSC_SHADOW_STYLES = `
.video-speed-overlay {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 10px 20px;
    border-radius: 5px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    font-size: 16px;
    z-index: 999999;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.3s ease;
}
.video-speed-controls {
    position: fixed;
    top: 20px;
    left: 20px;
    display: flex;
    align-items: center;
    background: rgba(0, 0, 0, 0.8);
    padding: 2px 4px;
    border-radius: 5px;
    z-index: 999999;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s ease;
}
.video-speed-controls button {
    background: transparent;
    border: none;
    color: white;
    min-height: 40px;
    padding: 8px 12px;
    border-radius: 3px;
    cursor: pointer;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.01em;
    line-height: 1.2;
    text-decoration: underline;
    text-underline-offset: 2px;
    pointer-events: auto;
}
.video-speed-controls button:focus {
    outline: 2px solid rgba(255, 255, 255, 0.85);
    outline-offset: -2px;
}
.video-speed-controls button:hover {
    background: rgba(255, 255, 255, 0.1);
}
.video-speed-help {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0, 0, 0, 0.88);
    color: white;
    padding: 16px 20px;
    border-radius: 8px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    font-size: 14px;
    line-height: 1.45;
    z-index: 1000000;
    min-width: 220px;
    max-width: min(360px, calc(100vw - 32px));
    display: none;
    pointer-events: auto;
}
.video-speed-help.visible { display: block; }
.video-speed-help h2 { margin: 0 0 12px 0; font-size: 15px; font-weight: 600; }
.video-speed-help dl {
    margin: 0;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 6px 16px;
}
.video-speed-help dt { color: rgba(255, 255, 255, 0.75); }
.video-speed-help dd {
    margin: 0;
    font-family: ui-monospace, "SF Mono", Monaco, monospace;
    text-align: right;
}
.video-speed-help .help-note {
    margin: 12px 0 0 0;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.65);
}
.vsc-duplicate-banner,
.vsc-contract-alarm {
    position: fixed;
    top: 12px;
    right: 12px;
    left: auto;
    max-width: min(360px, calc(100vw - 24px));
    background: #1A272C;
    color: #F8F9FA;
    border: 2px solid #C9003A;
    padding: 10px 12px;
    border-radius: 6px;
    font: 500 13px/1.35 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    z-index: 1000001;
    pointer-events: auto;
}
.vsc-duplicate-banner button,
.vsc-contract-alarm button {
    margin-top: 8px;
    margin-right: 6px;
    pointer-events: auto;
}
`;

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        VSC_PAGE_CONTRACT,
        vscIsYouTubeWatchPage,
        vscEvaluatePageContract,
        VSC_SHADOW_STYLES
    };
}
