/**
 * Content Script - Extracts page data for AI processing
 * Runs on all pages and listens for messages from popup
 */

function getPageData() {
  // Get basic page metadata
  const title = document.title || '';
  const metaDesc = document.querySelector('meta[name="description"]')?.content || '';
  
  // Try to find price (supports multiple currency formats)
  const price = (() => {
    const pricePatterns = [
      /\$\s?\d[\d,]*\.?\d*/,  // USD
      /₹\s?\d[\d,]*\.?\d*/,   // INR
      /€\s?\d[\d,]*\.?\d*/,   // EUR
      /£\s?\d[\d,]*\.?\d*/,   // GBP
    ];
    
    const bodyText = document.body.innerText;
    for (const pattern of pricePatterns) {
      const match = bodyText.match(pattern);
      if (match) return match[0];
    }
    return null;
  })();

  // Get first 3 visible images (excluding tiny icons/logos)
  const imgs = Array.from(document.images)
    .filter(img => img.width > 100 && img.height > 100) // Filter out small icons
    .slice(0, 3)
    .map(i => i.src);
  
  // Get currently selected text
  const selected = window.getSelection().toString().trim() || '';
  
  // Get Open Graph data if available
  const ogTitle = document.querySelector('meta[property="og:title"]')?.content || '';
  const ogDescription = document.querySelector('meta[property="og:description"]')?.content || '';
  const ogImage = document.querySelector('meta[property="og:image"]')?.content || '';
  
  return {
    title,
    metaDesc,
    imgs,
    price,
    selected,
    url: location.href,
    og: {
      title: ogTitle,
      description: ogDescription,
      image: ogImage
    }
  };
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg === 'GET_PAGE_DATA') {
    try {
      const data = getPageData();
      sendResponse(data);
    } catch (error) {
      sendResponse({ error: error.message });
    }
  }
  return true; // Keep message channel open for async response
});

console.log('AI Super Copy content script loaded');
