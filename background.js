// Background Service Worker for JC Interceptor

// Storage keys
const STORAGE_KEYS = {
  RULES: 'interceptRules',
  ENABLED: 'interceptEnabled',
  CORS_BYPASS: 'corsBypassEnabled'
};

// Initialize extension
chrome.runtime.onInstalled.addListener(async () => {
  console.log('JC Interceptor installed');
  
  // Initialize default settings
  const { interceptEnabled, corsBypassEnabled } = await chrome.storage.local.get([
    STORAGE_KEYS.ENABLED,
    STORAGE_KEYS.CORS_BYPASS
  ]);
  
  if (interceptEnabled === undefined) {
    await chrome.storage.local.set({ [STORAGE_KEYS.ENABLED]: true });
  }
  
  if (corsBypassEnabled === undefined) {
    await chrome.storage.local.set({ [STORAGE_KEYS.CORS_BYPASS]: true });
  }
  
  await updateDynamicRules();
});

let updatingRules = false;
let queuedUpdate = false;
async function scheduleUpdateDynamicRules() {
  if (updatingRules) {
    queuedUpdate = true;
    return;
  }
  updatingRules = true;
  try {
    await updateDynamicRules();
  } finally {
    updatingRules = false;
    if (queuedUpdate) {
      queuedUpdate = false;
      await scheduleUpdateDynamicRules();
    }
  }
}

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local') {
    if (changes[STORAGE_KEYS.RULES] || changes[STORAGE_KEYS.CORS_BYPASS]) {
      scheduleUpdateDynamicRules();
    }
  }
});

// Update dynamic rules based on stored configuration
async function updateDynamicRules() {
  try {
    const {
      interceptRules = [],
      interceptEnabled = true,
      corsBypassEnabled = true
    } = await chrome.storage.local.get([
      STORAGE_KEYS.RULES,
      STORAGE_KEYS.ENABLED,
      STORAGE_KEYS.CORS_BYPASS
    ]);

    // Force remove rule ID 10000 to avoid collision
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: [10000]
    });

    // Optional delay to ensure removal is processed
    await new Promise(resolve => setTimeout(resolve, 100));

    const existingRules = await chrome.declarativeNetRequest.getDynamicRules();
    const ruleIdsToRemove = existingRules.map(rule => rule.id);

    const usedIds = new Set(ruleIdsToRemove);
    const rulesToAdd = [];
    let nextId = 1;

    const getNextUniqueId = () => {
      while (usedIds.has(nextId)) nextId++;
      usedIds.add(nextId);
      return nextId;
    };

    if (interceptEnabled && interceptRules.length > 0) {
      interceptRules
        .filter(rule => rule.enabled)
        .filter(rule => rule.actionType !== 'corsBypass' || corsBypassEnabled)
        .forEach((rule) => {
          const dnrRule = {
            id: getNextUniqueId(),
            priority: rule.priority || 1,
            action: {},
            condition: {}
          };

          // Match type
          if (rule.matchType === 'exact') {
            dnrRule.condition.urlFilter = rule.matchUrl;
          } else if (rule.matchType === 'contains') {
            dnrRule.condition.urlFilter = `*${rule.matchUrl}*`;
          } else if (rule.matchType === 'startsWith') {
            dnrRule.condition.urlFilter = `${rule.matchUrl}*`;
          } else if (rule.matchType === 'regex') {
            dnrRule.condition.regexFilter = rule.matchUrl;
          }

          // Resource types
          if (rule.resourceTypes?.length > 0) {
            dnrRule.condition.resourceTypes = rule.resourceTypes;
          }

          // Action type
          if (rule.actionType === 'redirect') {
            dnrRule.action.type = 'redirect';
            dnrRule.action.redirect = { url: rule.redirectUrl };
          } else if (rule.actionType === 'block') {
            dnrRule.action.type = 'block';
          } else if (rule.actionType === 'modifyHeaders') {
            dnrRule.action.type = 'modifyHeaders';
            dnrRule.action.responseHeaders = rule.headers || [];
          } else if (rule.actionType === 'corsBypass') {
            dnrRule.action.type = 'modifyHeaders';
            const c = rule.corsConfig || {};
            const allowOrigin = c.allowOrigin?.trim() || '*';
            const allowMethods = c.allowMethods?.trim() || 'GET, POST, PUT, DELETE, PATCH, OPTIONS';
            const allowHeaders = c.allowHeaders?.trim() || '*';
            const exposeHeaders = c.exposeHeaders?.trim() || '*';
            const includeCredentials = c.allowCredentials !== undefined ? !!c.allowCredentials : true;

            const respHeaders = [
              { header: 'access-control-allow-origin', operation: 'set', value: allowOrigin },
              { header: 'access-control-allow-methods', operation: 'set', value: allowMethods },
              { header: 'access-control-allow-headers', operation: 'set', value: allowHeaders },
              { header: 'access-control-expose-headers', operation: 'set', value: exposeHeaders }
            ];
            if (includeCredentials) {
              respHeaders.push({ header: 'access-control-allow-credentials', operation: 'set', value: 'true' });
            }
            dnrRule.action.responseHeaders = respHeaders;
          }

          rulesToAdd.push(dnrRule);
        });
    }

    // Add global CORS rule if needed
    const hasCorsRule = interceptEnabled && interceptRules.some(r => r.enabled && r.actionType === 'corsBypass');
    if (corsBypassEnabled && !hasCorsRule) {
      let globalRuleId = 10000;
      while (usedIds.has(globalRuleId)) globalRuleId++;
      usedIds.add(globalRuleId);

      const globalCorsRule = {
        id: globalRuleId,
        priority: 1,
        action: {
          type: 'modifyHeaders',
          responseHeaders: [
            { header: 'access-control-allow-origin', operation: 'set', value: '*' },
            { header: 'access-control-allow-methods', operation: 'set', value: 'GET, POST, PUT, DELETE, PATCH, OPTIONS' },
            { header: 'access-control-allow-headers', operation: 'set', value: '*' },
            { header: 'access-control-allow-credentials', operation: 'set', value: 'true' },
            { header: 'access-control-expose-headers', operation: 'set', value: '*' }
          ]
        },
        condition: {
          resourceTypes: [
            'main_frame', 'sub_frame', 'stylesheet', 'script', 'image', 'font',
            'xmlhttprequest', 'ping', 'csp_report', 'media', 'websocket', 'other'
          ]
        }
      };

      rulesToAdd.push(globalCorsRule);
    }

    // Debug logging
    console.log('Removing rule IDs:', ruleIdsToRemove);
    console.log('Adding rule IDs:', rulesToAdd.map(r => r.id));

    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: ruleIdsToRemove,
      addRules: rulesToAdd
    });

    console.log('Dynamic rules updated successfully');
  } catch (error) {
    console.error('Error updating dynamic rules:', error);
  }
}


// Message handling for popup and options page
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'getRules') {
    chrome.storage.local.get([STORAGE_KEYS.RULES], (result) => {
      sendResponse({ rules: result[STORAGE_KEYS.RULES] || [] });
    });
    return true;
  } else if (message.action === 'saveRules') {
    chrome.storage.local.set({ [STORAGE_KEYS.RULES]: message.rules }, () => {
      sendResponse({ success: true });
    });
    return true;
  } else if (message.action === 'toggleInterception') {
    chrome.storage.local.set({ [STORAGE_KEYS.ENABLED]: message.enabled }, async () => {
      scheduleUpdateDynamicRules();
      sendResponse({ success: true });
    });
    return true;
  } else if (message.action === 'toggleCORSBypass') {
    chrome.storage.local.set({ [STORAGE_KEYS.CORS_BYPASS]: message.enabled }, async () => {
      scheduleUpdateDynamicRules();
      sendResponse({ success: true });
    });
    return true;
  }
});

// Log intercepted requests for debugging
chrome.declarativeNetRequest.onRuleMatchedDebug.addListener((details) => {
  console.log('Rule matched:', details);
});
