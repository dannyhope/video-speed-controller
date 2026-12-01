chrome.runtime.onMessage.addListener((message, sender) => {
	if (message.action !== 'openSidePanel') {
		return;
	}

	const windowId = sender.tab?.windowId;
	if (windowId == null) {
		return;
	}

	if (chrome.sidePanel?.open) {
		chrome.sidePanel.open({ windowId }).catch((error) => {
			console.warn('[VSC] Could not open side panel:', error);
			openSettingsFallback();
		});
		return;
	}

	openSettingsFallback();
});

function openSettingsFallback() {
	const popupUrl = chrome.runtime.getURL('popup.html');

	if (typeof chrome.action?.openPopup === 'function') {
		chrome.action.openPopup().catch(() => {
			chrome.tabs.create({ url: popupUrl });
		});
		return;
	}

	chrome.tabs.create({ url: popupUrl });
}
