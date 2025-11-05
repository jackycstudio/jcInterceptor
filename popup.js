// Popup.js - UI Logic for JC Interceptor

let rules = [];
let editingRuleIndex = null;

// DOM Elements
const enableToggle = document.getElementById('enableToggle');
const statusText = document.getElementById('statusText');
const corsBypassToggle = document.getElementById('corsBypassToggle');
const addRuleBtn = document.getElementById('addRuleBtn');
const rulesList = document.getElementById('rulesList');
const ruleModal = document.getElementById('ruleModal');
const closeModal = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const ruleForm = document.getElementById('ruleForm');
const optionsBtn = document.getElementById('optionsBtn');
const actionType = document.getElementById('actionType');
const redirectUrlGroup = document.getElementById('redirectUrlGroup');
const corsSettingsGroup = document.getElementById('corsSettingsGroup');
const allowOriginInput = document.getElementById('allowOrigin');
const allowMethodsInput = document.getElementById('allowMethods');
const allowHeadersInput = document.getElementById('allowHeaders');
const allowCredentialsInput = document.getElementById('allowCredentials');
const exposeHeadersInput = document.getElementById('exposeHeaders');

// Initialize popup
async function init() {
  // Load settings
  const { interceptEnabled = true, corsBypassEnabled = true } = await chrome.storage.local.get([
    'interceptEnabled',
    'corsBypassEnabled'
  ]);
  
  enableToggle.checked = interceptEnabled;
  statusText.textContent = interceptEnabled ? 'Enabled' : 'Disabled';
  corsBypassToggle.checked = corsBypassEnabled;
  
  // Load rules
  await loadRules();
}

// Load rules from storage
async function loadRules() {
  const response = await chrome.runtime.sendMessage({ action: 'getRules' });
  rules = response.rules || [];
  renderRules();
}

// Render rules list
function renderRules() {
  if (rules.length === 0) {
    rulesList.innerHTML = `
      <div class="empty-state">
        <p>No rules configured yet</p>
        <p class="hint">Click "Add Rule" to create your first redirect rule</p>
      </div>
    `;
    return;
  }
  
  rulesList.innerHTML = rules.map((rule, index) => `
    <div class="rule-card">
      <div class="rule-header">
        <div class="rule-name">
          ${escapeHtml(rule.name)}
          <span class="rule-badge ${rule.enabled ? 'badge-enabled' : 'badge-disabled'}">
            ${rule.enabled ? 'Active' : 'Inactive'}
          </span>
        </div>
        <div class="rule-actions">
          <button class="icon-btn" data-action="toggle" data-index="${index}">
            ${rule.enabled ? '⏸️' : '▶️'}
          </button>
          <button class="icon-btn" data-action="edit" data-index="${index}">✏️</button>
          <button class="icon-btn" data-action="delete" data-index="${index}">🗑️</button>
        </div>
      </div>
      <div class="rule-details">
        <div><strong>Match:</strong> ${escapeHtml(rule.matchUrl)} (${rule.matchType})</div>
        ${rule.actionType === 'redirect' ? `<div><strong>Redirect to:</strong> ${escapeHtml(rule.redirectUrl)}</div>` : ''}
        <div><strong>Action:</strong> ${rule.actionType} | <strong>Priority:</strong> ${rule.priority || 1}</div>
      </div>
    </div>
  `).join('');
  
  // Add event listeners to rule action buttons
  document.querySelectorAll('.rule-card .icon-btn').forEach(btn => {
    btn.addEventListener('click', handleRuleAction);
  });
}

// Handle rule actions (toggle, edit, delete)
async function handleRuleAction(e) {
  const action = e.currentTarget.dataset.action;
  const index = parseInt(e.currentTarget.dataset.index);
  
  switch (action) {
    case 'toggle':
      rules[index].enabled = !rules[index].enabled;
      await saveRules();
      break;
    case 'edit':
      openEditModal(index);
      break;
    case 'delete':
      if (confirm(`Are you sure you want to delete "${rules[index].name}"?`)) {
        rules.splice(index, 1);
        await saveRules();
      }
      break;
  }
}

// Open modal for adding/editing rules
function openAddModal() {
  editingRuleIndex = null;
  document.getElementById('modalTitle').textContent = 'Add New Rule';
  ruleForm.reset();
  document.getElementById('priority').value = 1;
  // Default CORS values
  if (allowOriginInput) allowOriginInput.value = '*';
  if (allowMethodsInput) allowMethodsInput.value = 'GET, POST, PUT, DELETE, PATCH, OPTIONS';
  if (allowHeadersInput) allowHeadersInput.value = '*';
  if (allowCredentialsInput) allowCredentialsInput.checked = true;
  if (exposeHeadersInput) exposeHeadersInput.value = '*';
  updateRedirectUrlVisibility();
  ruleModal.classList.add('active');
}

function openEditModal(index) {
  editingRuleIndex = index;
  const rule = rules[index];
  
  document.getElementById('modalTitle').textContent = 'Edit Rule';
  document.getElementById('ruleName').value = rule.name;
  document.getElementById('matchType').value = rule.matchType;
  document.getElementById('matchUrl').value = rule.matchUrl;
  document.getElementById('actionType').value = rule.actionType;
  document.getElementById('redirectUrl').value = rule.redirectUrl || '';
  document.getElementById('priority').value = rule.priority || 1;
  if (rule.actionType === 'corsBypass') {
    const c = rule.corsConfig || {};
    if (allowOriginInput) allowOriginInput.value = c.allowOrigin || '*';
    if (allowMethodsInput) allowMethodsInput.value = c.allowMethods || 'GET, POST, PUT, DELETE, PATCH, OPTIONS';
    if (allowHeadersInput) allowHeadersInput.value = c.allowHeaders || '*';
    if (allowCredentialsInput) allowCredentialsInput.checked = (c.allowCredentials === undefined) ? true : !!c.allowCredentials;
    if (exposeHeadersInput) exposeHeadersInput.value = c.exposeHeaders || '*';
  }
  
  updateRedirectUrlVisibility();
  ruleModal.classList.add('active');
}

function closeModalWindow() {
  ruleModal.classList.remove('active');
  editingRuleIndex = null;
}

// Update redirect URL field visibility based on action type
function updateRedirectUrlVisibility() {
  const actionValue = actionType.value;
  redirectUrlGroup.style.display = actionValue === 'redirect' ? 'block' : 'none';
  if (corsSettingsGroup) {
    corsSettingsGroup.style.display = actionValue === 'corsBypass' ? 'block' : 'none';
  }
  
  const redirectUrlInput = document.getElementById('redirectUrl');
  if (actionValue === 'redirect') {
    redirectUrlInput.required = true;
  } else {
    redirectUrlInput.required = false;
  }
}

// Save rule from form
async function handleFormSubmit(e) {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById('ruleName').value,
    matchType: document.getElementById('matchType').value,
    matchUrl: document.getElementById('matchUrl').value,
    actionType: document.getElementById('actionType').value,
    redirectUrl: document.getElementById('redirectUrl').value,
    priority: parseInt(document.getElementById('priority').value),
    enabled: true
  };
  if (formData.actionType === 'corsBypass') {
    formData.corsConfig = {
      allowOrigin: (allowOriginInput.value || '*').trim(),
      allowMethods: (allowMethodsInput.value || 'GET, POST, PUT, DELETE, PATCH, OPTIONS').trim(),
      allowHeaders: (allowHeadersInput.value || '*').trim(),
      allowCredentials: !!allowCredentialsInput.checked,
      exposeHeaders: (exposeHeadersInput.value || '*').trim()
    };
    // Ensure redirectUrl is empty for CORS rules
    formData.redirectUrl = '';
  }
  
  if (editingRuleIndex !== null) {
    rules[editingRuleIndex] = { ...rules[editingRuleIndex], ...formData };
  } else {
    rules.push(formData);
  }
  
  await saveRules();
  closeModalWindow();
}

// Save rules to storage
async function saveRules() {
  await chrome.runtime.sendMessage({ action: 'saveRules', rules });
  await loadRules();
}

// Toggle interception
enableToggle.addEventListener('change', async (e) => {
  const enabled = e.target.checked;
  statusText.textContent = enabled ? 'Enabled' : 'Disabled';
  await chrome.runtime.sendMessage({ action: 'toggleInterception', enabled });
});

// Toggle CORS bypass
corsBypassToggle.addEventListener('change', async (e) => {
  const enabled = e.target.checked;
  await chrome.runtime.sendMessage({ action: 'toggleCORSBypass', enabled });
});

// Event listeners
addRuleBtn.addEventListener('click', openAddModal);
closeModal.addEventListener('click', closeModalWindow);
cancelBtn.addEventListener('click', closeModalWindow);
ruleForm.addEventListener('submit', handleFormSubmit);
actionType.addEventListener('change', updateRedirectUrlVisibility);
optionsBtn.addEventListener('click', () => {
  chrome.runtime.openOptionsPage();
});

// Close modal when clicking outside
ruleModal.addEventListener('click', (e) => {
  if (e.target === ruleModal) {
    closeModalWindow();
  }
});

// Utility function to escape HTML
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Initialize on load
init();
