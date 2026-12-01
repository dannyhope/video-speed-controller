// Detect a second *install* of Video Speed Controller (not other tabs of the same install).

const VSC_DUPLICATE_CHANNEL = 'vsc-duplicate-instance';

function vscGetInstallId(runtimeLike) {
    try {
        if (runtimeLike && typeof runtimeLike.id === 'string' && runtimeLike.id) {
            return runtimeLike.id;
        }
    } catch (_) { /* ignore */ }
    try {
        if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id) {
            return chrome.runtime.id;
        }
    } catch (_) { /* ignore */ }
    try {
        if (typeof browser !== 'undefined' && browser.runtime && browser.runtime.id) {
            return browser.runtime.id;
        }
    } catch (_) { /* ignore */ }
    return null;
}

/**
 * True when the peer message is from a different extension install.
 * Same install in another tab shares installId — that must not warn.
 * Peers without an installId are ignored (legacy / incomplete messages).
 */
function vscIsForeignInstall(selfInstallId, peerMessage) {
    if (!selfInstallId || !peerMessage || typeof peerMessage !== 'object') return false;
    const peerId = peerMessage.installId;
    if (typeof peerId !== 'string' || !peerId) return false;
    return peerId !== selfInstallId;
}

function vscDuplicateInstallBannerText(otherInstallCount) {
    const n = Math.max(1, Number(otherInstallCount) || 1);
    const other = n === 1 ? '1 other install' : `${n} other installs`;
    return `Another install of Video Speed Controller is running (${other}). Two installs are allowed — this warning is so you know. Open your browser’s extensions page and turn off the extra copy if you did not mean to run both.`;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        VSC_DUPLICATE_CHANNEL,
        vscGetInstallId,
        vscIsForeignInstall,
        vscDuplicateInstallBannerText
    };
}
