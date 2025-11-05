// Options.js - Options Page Logic for JC Interceptor

let rules = [];

// DOM Elements
const interceptEnabled = document.getElementById('interceptEnabled');
const corsBypassEnabled = document.getElementById('corsBypassEnabled');
const rulesTableBody = document.getElementById('rulesTableBody');
const addRuleBtn = document.getElementById('addRuleBtn');
const exportBtn = document.getElementById('exportBtn');
const importBtn = document.getElementById('importBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const exportJsonBtn = document.getElementById('exportJsonBtn');
const importJsonBtn = document.getElementById('importJsonBtn');
const importFileInput = document.getElementById('importFileInput');
const statusMessage = document.getElementById('statusMessage');

// Initialize options page
async function init() {
  // Load settings
  const { interceptEnabled: interceptEnabledValue = true, corsBypassEnabled: corsBypassValue = true } = 
    await chrome.storage.local.get(['interceptEnabled', 'corsBypassEnabled']);
  
  interceptEnabled.checked = interceptEnabledValue;
  corsBypassEnabled.checked = corsBypassValue;
  
  // Load rules
  await loadRules();
}

// Load rules from storage
async function loadRules() {
  const response = await chrome.runtime.sendMessage({ action: 'getRules' });
  rules = response.rules || [];
  renderRulesTable();
}

// Render rules table
function renderRulesTable() {
  if (rules.length === 0) {
    rulesTableBody.innerHTML = '<tr class="empty-row"><td colspan="7">No rules configured</td></tr>';
    return;
  }
  
  rulesTableBody.innerHTML = rules.map((rule, index) => `
    <tr>
      <td>
        <input type="checkbox" class="rule-enabled-toggle" data-index="${index}" ${rule.enabled ? 'checked' : ''}>
      </td>
      <td>${escapeHtml(rule.name)}</td>
      <td>
        <code>${escapeHtml(rule.matchUrl)}</code>
        <br>
        <small style="color: #666;">${rule.matchType}</small>
      </td>
      <td><span style="text-transform: capitalize;">${rule.actionType}</span></td>
      <td>${rule.redirectUrl ? `<code style="font-size: 12px;">${escapeHtml(rule.redirectUrl)}</code>` : '-'}</td>
      <td>${rule.priority || 1}</td>
      <td>
        <div class="rule-actions-cell">
          <button class="icon-btn" data-action="edit" data-index="${index}" title="Edit">✏️</button>
          <button class="icon-btn" data-action="duplicate" data-index="${index}" title="Duplicate">📋</button>
          <button class="icon-btn" data-action="delete" data-index="${index}" title="Delete">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
  
  // Add event listeners
  document.querySelectorAll('.rule-enabled-toggle').forEach(toggle => {
    toggle.addEventListener('change', handleToggleRule);
  });
  
  document.querySelectorAll('.icon-btn').forEach(btn => {
    btn.addEventListener('click', handleRuleAction);
  });
}

// Handle rule toggle
async function handleToggleRule(e) {
  const index = parseInt(e.target.dataset.index);
  rules[index].enabled = e.target.checked;
  await saveRules();
  showStatus('Rule updated successfully', 'success');
}

// Handle rule actions
async function handleRuleAction(e) {
  const action = e.currentTarget.dataset.action;
  const index = parseInt(e.currentTarget.dataset.index);
  
  switch (action) {
    case 'edit':
      editRule(index);
      break;
    case 'duplicate':
      duplicateRule(index);
      break;
    case 'delete':
      if (confirm(`Are you sure you want to delete "${rules[index].name}"?`)) {
        rules.splice(index, 1);
        await saveRules();
        showStatus('Rule deleted successfully', 'success');
      }
      break;
  }
}

// Edit rule (open popup in new window)
function editRule(index) {
  // Store the rule index to edit
  chrome.storage.local.set({ editingRuleIndex: index });
  // Open popup
  chrome.action.openPopup();
}

// Duplicate rule
async function duplicateRule(index) {
  const originalRule = rules[index];
  const duplicatedRule = {
    ...originalRule,
    name: `${originalRule.name} (Copy)`,
    enabled: false
  };
  rules.push(duplicatedRule);
  await saveRules();
  showStatus('Rule duplicated successfully', 'success');
}

// Save rules to storage
async function saveRules() {
  await chrome.runtime.sendMessage({ action: 'saveRules', rules });
  await loadRules();
}

// Export rules as JSON file
function exportRules() {
  const dataStr = JSON.stringify(rules, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `jc-interceptor-rules-${Date.now()}.json`;
  link.click();
  URL.revokeObjectURL(url);
  showStatus('Rules exported successfully', 'success');
}

// Import rules from JSON file
function importRules(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = async (e) => {
    try {
      const importedRules = JSON.parse(e.target.result);
      
      if (!Array.isArray(importedRules)) {
        throw new Error('Invalid format: rules must be an array');
      }
      
      // Validate rules structure
      for (const rule of importedRules) {
        if (!rule.name || !rule.matchUrl || !rule.actionType) {
          throw new Error('Invalid rule structure');
        }
      }
      
      if (confirm(`Import ${importedRules.length} rules? This will replace all existing rules.`)) {
        rules = importedRules;
        await saveRules();
        showStatus(`Successfully imported ${importedRules.length} rules`, 'success');
      }
    } catch (error) {
      showStatus(`Import failed: ${error.message}`, 'error');
    }
  };
  reader.readAsText(file);
  event.target.value = ''; // Reset file input
}

// Clear all rules
async function clearAllRules() {
  if (confirm('Are you sure you want to delete ALL rules? This cannot be undone.')) {
    rules = [];
    await saveRules();
    showStatus('All rules cleared', 'success');
  }
}

// Show status message
function showStatus(message, type) {
  statusMessage.textContent = message;
  statusMessage.className = `status-message ${type}`;
  
  setTimeout(() => {
    statusMessage.className = 'status-message';
  }, 3000);
}

// Utility function to escape HTML
function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Event listeners
interceptEnabled.addEventListener('change', async (e) => {
  await chrome.runtime.sendMessage({ action: 'toggleInterception', enabled: e.target.checked });
  showStatus(`Request interception ${e.target.checked ? 'enabled' : 'disabled'}`, 'success');
});

corsBypassEnabled.addEventListener('change', async (e) => {
  await chrome.runtime.sendMessage({ action: 'toggleCORSBypass', enabled: e.target.checked });
  showStatus(`CORS bypass ${e.target.checked ? 'enabled' : 'disabled'}`, 'success');
});

addRuleBtn.addEventListener('click', () => {
  chrome.action.openPopup();
});

exportBtn.addEventListener('click', exportRules);
exportJsonBtn.addEventListener('click', exportRules);

importBtn.addEventListener('click', () => {
  importFileInput.click();
});

importJsonBtn.addEventListener('click', () => {
  importFileInput.click();
});

importFileInput.addEventListener('change', importRules);

clearAllBtn.addEventListener('click', clearAllRules);

// Initialize on load
init();

// Auto-refresh when rules/settings change elsewhere (e.g., popup)
chrome.storage.onChanged.addListener(async (changes, area) => {
  if (area !== 'local') return;
  if (changes.interceptRules) {
    await loadRules();
  }
  if (changes.interceptEnabled) {
    interceptEnabled.checked = !!changes.interceptEnabled.newValue;
  }
  if (changes.corsBypassEnabled) {
    corsBypassEnabled.checked = !!changes.corsBypassEnabled.newValue;
  }
});
