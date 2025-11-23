/**
 * Background Service Worker
 * Handles extension lifecycle and potential auth flows
 */

chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === 'install') {
        console.log('AI Super Copy installed successfully');
        // Could open onboarding page here
    } else if (details.reason === 'update') {
        console.log('AI Super Copy updated to version', chrome.runtime.getManifest().version);
    }
});

// Listen for extension icon clicks (if needed for future features)
chrome.action.onClicked.addListener((tab) => {
    console.log('Extension icon clicked on tab:', tab.id);
});

// Keep service worker alive during active operations
let keepAlive;
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === 'KEEP_ALIVE') {
        keepAlive = true;
        sendResponse({ status: 'alive' });
    }
    return true;
});
