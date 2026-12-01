// Pure speed helpers — unit-tested; used by content script behaviour.

function clampSpeedIndex(index, length) {
    if (!length) return 0;
    return Math.max(0, Math.min(length - 1, index));
}

function stepSpeedIndex(currentIndex, direction, length) {
    return clampSpeedIndex(currentIndex + direction, length);
}

function resetOrToggleIndex(currentIndex, lastIndex, normalIndex) {
    if (currentIndex === normalIndex) {
        if (lastIndex !== undefined && lastIndex !== normalIndex) {
            return lastIndex;
        }
        return normalIndex;
    }
    return normalIndex;
}

function matchesShortcut(key, setting) {
    if (!setting) return false;
    const keys = String(setting)
        .split(',')
        .map((part) => part.trim().toLowerCase())
        .filter(Boolean);
    return keys.includes(String(key).toLowerCase());
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        clampSpeedIndex,
        stepSpeedIndex,
        resetOrToggleIndex,
        matchesShortcut
    };
}
