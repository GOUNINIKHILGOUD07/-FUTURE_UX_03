/* =============================================
   NexaCRM — script.js
   Vanilla JS SPA Logic
   ============================================= */

'use strict';

/* =============================================
   DATA STORE
   ============================================= */

const TEAM = [
  { id: 1, name: 'NIKHIL R.', full: 'NIKHIL GOUD', role: 'Account Director', color: '#2563EB', initial: 'A' },
  { id: 2, name: 'Sam K.', full: 'Sam Klein', role: 'SEO Strategist', color: '#10B981', initial: 'S' },
  { id: 3, name: 'Maya T.', full: 'Maya Torres', role: 'PPC Manager', color: '#F59E0B', initial: 'M' },
  { id: 4, name: 'Ryan P.', full: 'Ryan Patel', role: 'Content Lead', color: '#EF4444', initial: 'R' },
  { id: 5, name: 'Kim L.', full: 'Kim Lee', role: 'Social Media', color: '#8B5CF6', initial: 'K' },
];

const LOGO_COLORS = ['#2563EB','#10B981','#F59E0B','#EF4444','#8B5CF6','#EC4899','#06B6D4','#84CC16'];

let leads = [
  { id: 1, company: 'Apex Digital Co.', contact: 'Laura Kim', deal: 18500, stage: 'New', assigned: 'NIKHIL R.', status: 'Hot', followup: '2026-03-01' },
  { id: 2, company: 'BrightWave Media', contact: 'Ethan Clark', deal: 9200, stage: 'Contacted', assigned: 'Sam K.', status: 'Warm', followup: '2026-02-28' },
  { id: 3, company: 'Cloudify Corp', contact: 'Priya Shah', deal: 32000, stage: 'Proposal Sent', assigned: 'Maya T.', status: 'Hot', followup: '2026-03-05' },
  { id: 4, company: 'DeltaForce Labs', contact: 'Jake Morris', deal: 7500, stage: 'Won', assigned: 'Ryan P.', status: 'Warm', followup: '2026-03-10' },
  { id: 5, company: 'Echo Startup', contact: 'Nina Wang', deal: 4200, stage: 'New', assigned: 'Kim L.', status: 'Cold', followup: '2026-03-15' },
  { id: 6, company: 'Frontier Analytics', contact: 'Marcus Lee', deal: 24000, stage: 'Contacted', assigned: 'NIKHIL R.', status: 'Hot', followup: '2026-02-27' },
  { id: 7, company: 'GlobalPeak Inc.', contact: 'Sandra Bell', deal: 11000, stage: 'Proposal Sent', assigned: 'Sam K.', status: 'Warm', followup: '2026-03-08' },
  { id: 8, company: 'HorizonTech', contact: 'Omar Diaz', deal: 6700, stage: 'New', assigned: 'Maya T.', status: 'Cold', followup: '2026-03-20' },
  { id: 9, company: 'Infinity Growth', contact: 'Rachel Stone', deal: 41000, stage: 'Won', assigned: 'NIKHIL R.', status: 'Hot', followup: '2026-03-02' },
  { id: 10, company: 'JetScale Media', contact: 'Tom Walsh', deal: 8900, stage: 'Contacted', assigned: 'Ryan P.', status: 'Warm', followup: '2026-03-11' },
  { id: 11, company: 'Kinetic Brands', contact: 'Fiona Cross', deal: 16000, stage: 'Proposal Sent', assigned: 'Kim L.', status: 'Hot', followup: '2026-03-04' },
  { id: 12, company: 'LaunchPad Labs', contact: 'Arjun Mehta', deal: 5500, stage: 'New', assigned: 'Sam K.', status: 'Cold', followup: '2026-03-18' },
  { id: 13, company: 'MegaStore Online', contact: 'Diana Park', deal: 28000, stage: 'Contacted', assigned: 'Maya T.', status: 'Hot', followup: '2026-03-06' },
  { id: 14, company: 'NovaTech Solutions', contact: 'Chris Fox', deal: 19500, stage: 'Won', assigned: 'Ryan P.', status: 'Warm', followup: '2026-03-13' },
  { id: 15, company: 'Orbit Creative', contact: 'Leah Banks', deal: 7000, stage: 'New', assigned: 'Kim L.', status: 'Cold', followup: '2026-03-22' },
  { id: 16, company: 'PulseMedia Group', contact: 'Daniel Ross', deal: 22000, stage: 'Proposal Sent', assigned: 'NIKHIL R.', status: 'Hot', followup: '2026-03-03' },
  { id: 17, company: 'QuantumLeap Co.', contact: 'Amy Jordan', deal: 13400, stage: 'Contacted', assigned: 'Sam K.', status: 'Warm', followup: '2026-03-09' },
  { id: 18, company: 'Radiant Digital', contact: 'Kevin Chen', deal: 9100, stage: 'Won', assigned: 'Maya T.', status: 'Hot', followup: '2026-03-07' },
];

let clients = [
  { id: 1, company: 'Apex Digital Co.', contact: 'Laura Kim', services: ['SEO', 'PPC', 'Social'], billing: 6800, renewal: '2026-07-15', notes: 'Strong Q1. Planning to upsell content services in Q2.' },
  { id: 2, company: 'BrightWave Media', contact: 'Ethan Clark', services: ['Content', 'Email'], billing: 3200, renewal: '2026-04-01', notes: 'Renewal coming up. Good relationship, low churn risk.' },
  { id: 3, company: 'Cloudify Corp', contact: 'Priya Shah', services: ['SEO', 'Analytics'], billing: 5500, renewal: '2026-09-20', notes: 'Enterprise client. Quarterly review scheduled for March.' },
  { id: 4, company: 'DeltaForce Labs', contact: 'Jake Morris', services: ['PPC', 'CRO'], billing: 4100, renewal: '2026-06-30', notes: 'New client. Onboarding completed. First campaign live.' },
  { id: 5, company: 'Frontier Analytics', contact: 'Marcus Lee', services: ['SEO'], billing: 2800, renewal: '2026-08-15', notes: 'Long-term client since 2022. Very satisfied.' },
  { id: 6, company: 'GlobalPeak Inc.', contact: 'Sandra Bell', services: ['Social', 'Influencer', 'PPC'], billing: 9200, renewal: '2026-03-10', notes: 'High-value account. Renewal at risk due to budget cuts.' },
  { id: 7, company: 'HorizonTech', contact: 'Omar Diaz', services: ['Email', 'CRO'], billing: 2200, renewal: '2026-05-22', notes: 'Small account, good margins.' },
  { id: 8, company: 'Infinity Growth', contact: 'Rachel Stone', services: ['SEO', 'Content', 'Analytics'], billing: 7600, renewal: '2026-10-01', notes: 'Just signed 12-month contract. High growth client.' },
  { id: 9, company: 'JetScale Media', contact: 'Tom Walsh', services: ['PPC', 'Social'], billing: 4500, renewal: '2026-07-04', notes: 'E-commerce client. ROAS improved 38% last quarter.' },
  { id: 10, company: 'Kinetic Brands', contact: 'Fiona Cross', services: ['Content', 'Social'], billing: 3800, renewal: '2026-06-15', notes: 'Fashion brand. Heavy seasonal campaigns in Q3.' },
  { id: 11, company: 'MegaStore Online', contact: 'Diana Park', services: ['SEO', 'PPC', 'Email', 'CRO'], billing: 11400, renewal: '2026-12-31', notes: 'Largest account. Senior review monthly.' },
  { id: 12, company: 'NovaTech Solutions', contact: 'Chris Fox', services: ['Analytics', 'SEO'], billing: 3100, renewal: '2026-08-30', notes: 'SaaS client. Focused on organic lead gen.' },
];

let tasks = [
  { id: 1, title: 'Send Q1 performance report to Apex Digital', due: '2026-02-26', priority: 'High', assigned: 'NIKHIL R.', status: 'todo' },
  { id: 2, title: 'Set up Google Ads campaign for DeltaForce', due: '2026-02-27', priority: 'High', assigned: 'Maya T.', status: 'inprogress' },
  { id: 3, title: 'Keyword research for Cloudify Corp blog', due: '2026-03-02', priority: 'Medium', assigned: 'Sam K.', status: 'todo' },
  { id: 4, title: 'Review GlobalPeak renewal proposal', due: '2026-02-28', priority: 'High', assigned: 'NIKHIL R.', status: 'inprogress' },
  { id: 5, title: 'Create social content calendar for Kinetic Brands', due: '2026-03-05', priority: 'Medium', assigned: 'Kim L.', status: 'todo' },
  { id: 6, title: 'Monthly backlink audit — Frontier Analytics', due: '2026-02-25', priority: 'Low', assigned: 'Sam K.', status: 'completed' },
  { id: 7, title: 'Email sequence update for BrightWave', due: '2026-03-10', priority: 'Medium', assigned: 'Ryan P.', status: 'todo' },
  { id: 8, title: 'Onboarding call with Infinity Growth', due: '2026-02-24', priority: 'High', assigned: 'NIKHIL R.', status: 'completed' },
  { id: 9, title: 'Competitor analysis — JetScale Media', due: '2026-03-08', priority: 'Low', assigned: 'Ryan P.', status: 'inprogress' },
  { id: 10, title: 'CRO audit for MegaStore Online', due: '2026-03-01', priority: 'High', assigned: 'Maya T.', status: 'todo' },
];

let nextLeadId = 19;
let nextClientId = 13;
let nextTaskId = 11;

/* =============================================
   DOM HELPERS
   ============================================= */

const $ = id => document.getElementById(id);
const $q = sel => document.querySelector(sel);
const $qa = sel => document.querySelectorAll(sel);

function showToast(msg, type = 'success') {
  const toast = $('toast');
  toast.textContent = msg;
  toast.className = `toast ${type}`;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.add('hidden'), 3000);
}

function formatDate(str) {
  if (!str) return '—';
  const d = new Date(str + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatCurrency(val) {
  if (val >= 1000) return '$' + (val / 1000).toFixed(1) + 'K';
  return '$' + val.toLocaleString();
}

function isOverdue(dateStr) {
  if (!dateStr) return false;
  const today = new Date(); today.setHours(0,0,0,0);
  const d = new Date(dateStr + 'T00:00:00');
  return d < today;
}

function daysUntil(dateStr) {
  const today = new Date(); today.setHours(0,0,0,0);
  const d = new Date(dateStr + 'T00:00:00');
  return Math.ceil((d - today) / 86400000);
}

function getLogoColor(name) {
  let h = 0;
  for (let c of name) h = ((h << 5) - h) + c.charCodeAt(0);
  return LOGO_COLORS[Math.abs(h) % LOGO_COLORS.length];
}

/* =============================================
   NAVIGATION (SPA)
   ============================================= */

let currentPage = 'dashboard';

function navigateTo(page) {
  $qa('.page').forEach(p => p.classList.add('hidden'));
  $qa('.nav-item').forEach(n => n.classList.remove('active'));

  const pageEl = $(`page-${page}`);
  if (!pageEl) return;
  pageEl.classList.remove('hidden');
  currentPage = page;

  $qa('.nav-item').forEach(n => {
    if (n.dataset.page === page) n.classList.add('active');
  });

  // Render page
  switch(page) {
    case 'dashboard': renderDashboard(); break;
    case 'leads': renderLeadsTable(); break;
    case 'clients': renderClientsGrid(); break;
    case 'tasks': renderTasksBoard(); break;
    case 'reports': renderReports(); break;
    case 'settings': renderSettings(); break;
  }

  // Mobile: close sidebar
  closeMobileSidebar();
}

$qa('.nav-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(item.dataset.page);
  });
});

// "View All" tasks link on dashboard
document.addEventListener('click', e => {
  const target = e.target.closest('[data-page]');
  if (target && !target.classList.contains('nav-item')) {
    navigateTo(target.dataset.page);
  }
});

/* =============================================
   SIDEBAR TOGGLE
   ============================================= */

const sidebar = $('sidebar');
const mainWrapper = $('mainWrapper');

$('sidebarToggle').addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
});

// Mobile sidebar
const mobileBtn = $('mobileMenuBtn');
let sidebarOverlay = document.createElement('div');
sidebarOverlay.className = 'sidebar-overlay';
document.body.appendChild(sidebarOverlay);

function closeMobileSidebar() {
  sidebar.classList.remove('mobile-open');
  sidebarOverlay.classList.remove('show');
}

mobileBtn.addEventListener('click', () => {
  sidebar.classList.toggle('mobile-open');
  sidebarOverlay.classList.toggle('show');
});

sidebarOverlay.addEventListener('click', closeMobileSidebar);

/* =============================================
   DROPDOWNS
   ============================================= */

function toggleDropdown(btn, dropdown) {
  const isOpen = dropdown.classList.contains('open');
  // Close all
  $qa('.add-dropdown, .user-dropdown').forEach(d => d.classList.remove('open'));
  if (!isOpen) dropdown.classList.add('open');
}

$('addNewBtn').addEventListener('click', e => {
  e.stopPropagation();
  toggleDropdown($('addNewBtn'), $('addDropdown'));
});

$('userAvatarBtn').addEventListener('click', e => {
  e.stopPropagation();
  toggleDropdown($('userAvatarBtn'), $('userDropdown'));
});

document.addEventListener('click', () => {
  $qa('.add-dropdown, .user-dropdown').forEach(d => d.classList.remove('open'));
});

/* =============================================
   DATE
   ============================================= */

const today = new Date();
$('currentDate').textContent = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

/* =============================================
   KPI COUNTER ANIMATION
   ============================================= */

function animateCounters() {
  $qa('.kpi-value[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = prefix + current + suffix;
      if (current >= target) clearInterval(timer);
    }, 25);
  });
}

/* =============================================
   DASHBOARD RENDER
   ============================================= */

function renderDashboard() {
  animateCounters();
  renderPipeline();
  renderDashTasks();
}

/* =============================================
   LEAD PIPELINE (KANBAN)
   ============================================= */

const stageMap = { 'New': 'new', 'Contacted': 'contacted', 'Proposal Sent': 'proposal', 'Won': 'won' };

function renderPipeline() {
  ['new','contacted','proposal','won'].forEach(col => {
    const el = $(`col-${col}`);
    if (el) el.innerHTML = '';
  });

  const pipelineLeads = leads.filter(l => ['New','Contacted','Proposal Sent','Won'].includes(l.stage));

  let total = 0;
  pipelineLeads.forEach(lead => {
    const col = stageMap[lead.stage];
    const el = $(`col-${col}`);
    if (!el) return;
    total += lead.deal;
    el.appendChild(createPipelineCard(lead));
  });

  // Update counts
  ['new','contacted','proposal','won'].forEach(col => {
    const el = $(`count-${col}`);
    if (el) el.textContent = $(`col-${col}`).children.length;
  });

  const pt = $('pipelineTotal');
  if (pt) pt.textContent = `Total: ${formatCurrency(total)}`;

  initDragDrop();
}

function createPipelineCard(lead) {
  const card = document.createElement('div');
  card.className = 'pipeline-card';
  card.draggable = true;
  card.dataset.id = lead.id;
  card.innerHTML = `
    <div class="pipeline-card-header">
      <div class="pipeline-company">${lead.company}</div>
      <span class="status-tag tag-${lead.status}">${lead.status}</span>
    </div>
    <div class="pipeline-deal">${formatCurrency(lead.deal)}</div>
    <div class="pipeline-meta">
      <span class="member-chip">${lead.assigned}</span>
      <span class="pipeline-meta-item">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        ${formatDate(lead.followup)}
      </span>
    </div>
  `;
  return card;
}

/* =============================================
   DRAG AND DROP
   ============================================= */

let dragId = null;

function initDragDrop() {
  // Pipeline cards
  $qa('.pipeline-card').forEach(card => {
    card.addEventListener('dragstart', e => {
      dragId = parseInt(card.dataset.id);
      card.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    card.addEventListener('dragend', () => card.classList.remove('dragging'));
  });

  $qa('#kanbanBoard .kanban-column').forEach(col => {
    col.addEventListener('dragover', e => { e.preventDefault(); col.classList.add('drag-over'); });
    col.addEventListener('dragleave', () => col.classList.remove('drag-over'));
    col.addEventListener('drop', e => {
      e.preventDefault();
      col.classList.remove('drag-over');
      const colName = col.dataset.column;
      const stageReverse = { new:'New', contacted:'Contacted', proposal:'Proposal Sent', won:'Won' };
      const lead = leads.find(l => l.id === dragId);
      if (lead) {
        lead.stage = stageReverse[colName];
        renderPipeline();
        showToast(`${lead.company} moved to ${lead.stage}`, 'success');
      }
    });
  });
}

/* Task Drag and Drop */
function initTaskDragDrop() {
  $qa('.task-kanban-card').forEach(card => {
    card.addEventListener('dragstart', e => {
      dragId = parseInt(card.dataset.id);
      card.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    card.addEventListener('dragend', () => card.classList.remove('dragging'));
  });

  $qa('#tasksBoard .kanban-column').forEach(col => {
    col.addEventListener('dragover', e => { e.preventDefault(); col.classList.add('drag-over'); });
    col.addEventListener('dragleave', () => col.classList.remove('drag-over'));
    col.addEventListener('drop', e => {
      e.preventDefault();
      col.classList.remove('drag-over');
      const statusMap = { todo:'todo', inprogress:'inprogress', completed:'completed' };
      const task = tasks.find(t => t.id === dragId);
      if (task) {
        task.status = statusMap[col.dataset.column];
        renderTasksBoard();
        showToast('Task moved!', 'info');
      }
    });
  });
}

/* =============================================
   DASHBOARD TASKS
   ============================================= */

function renderDashTasks() {
  const list = $('dashTaskList');
  if (!list) return;
  list.innerHTML = '';
  const pending = tasks.filter(t => t.status !== 'completed').slice(0, 6);
  if (pending.length === 0) { list.innerHTML = '<p style="color:var(--text-muted);font-size:13px;text-align:center;padding:16px">No pending tasks!</p>'; return; }
  pending.forEach(task => {
    const item = document.createElement('div');
    item.className = 'task-item';
    item.dataset.id = task.id;
    const overdue = isOverdue(task.due);
    item.innerHTML = `
      <div class="task-checkbox" data-id="${task.id}"></div>
      <div class="task-info">
        <div class="task-title">${task.title}</div>
        <div class="task-meta">
          <span class="task-due ${overdue ? 'overdue' : ''}">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${formatDate(task.due)}
          </span>
          <span class="priority-dot priority-${task.priority}"></span>
          <span style="font-size:11px;color:var(--text-muted)">${task.priority}</span>
        </div>
      </div>
    `;
    list.appendChild(item);
  });

  list.addEventListener('click', e => {
    const box = e.target.closest('.task-checkbox');
    if (!box) return;
    const id = parseInt(box.dataset.id);
    const task = tasks.find(t => t.id === id);
    if (task) {
      task.status = task.status === 'completed' ? 'todo' : 'completed';
      renderDashTasks();
      showToast(task.status === 'completed' ? 'Task completed! ✓' : 'Task reopened', 'success');
    }
  });
}

/* =============================================
   LEADS TABLE
   ============================================= */

function renderLeadsTable() {
  const search = $('leadsSearch')?.value.toLowerCase() || '';
  const stage = $('stageFilter')?.value || '';
  const member = $('memberFilter')?.value || '';

  let filtered = leads.filter(l => {
    const matchSearch = !search || l.company.toLowerCase().includes(search) || l.contact.toLowerCase().includes(search);
    const matchStage = !stage || l.stage === stage;
    const matchMember = !member || l.assigned === member;
    return matchSearch && matchStage && matchMember;
  });

  const tbody = $('leadsTableBody');
  const empty = $('leadsEmpty');
  const count = $('leadsCount');

  if (!tbody) return;

  tbody.innerHTML = '';

  if (count) count.textContent = `${filtered.length} lead${filtered.length !== 1 ? 's' : ''}`;

  if (filtered.length === 0) {
    if (empty) empty.classList.remove('hidden');
    return;
  }
  if (empty) empty.classList.add('hidden');

  filtered.forEach(lead => {
    const tr = document.createElement('tr');
    const stageClass = lead.stage.replace(' ', '');
    tr.innerHTML = `
      <td><strong>${lead.company}</strong></td>
      <td>${lead.contact}</td>
      <td><strong style="color:var(--primary)">${formatCurrency(lead.deal)}</strong></td>
      <td><span class="stage-badge stage-${stageClass}">${lead.stage}</span></td>
      <td>
        <div style="display:flex;align-items:center;gap:6px">
          <div style="width:24px;height:24px;border-radius:50%;background:${getTeamMemberColor(lead.assigned)};display:flex;align-items:center;justify-content:center;color:#fff;font-size:10px;font-weight:700">${lead.assigned.charAt(0)}</div>
          ${lead.assigned}
        </div>
      </td>
      <td style="color:var(--text-secondary)">${formatDate(lead.followup)}</td>
      <td>
        <div class="action-btns">
          <button class="action-btn edit" data-id="${lead.id}">Edit</button>
          <button class="action-btn delete" data-id="${lead.id}">Delete</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  // Edit/delete handlers
  tbody.addEventListener('click', e => {
    const editBtn = e.target.closest('.action-btn.edit');
    const delBtn = e.target.closest('.action-btn.delete');
    if (editBtn) {
      const lead = leads.find(l => l.id === parseInt(editBtn.dataset.id));
      if (lead) openLeadModal(lead);
    }
    if (delBtn) {
      const id = parseInt(delBtn.dataset.id);
      leads = leads.filter(l => l.id !== id);
      renderLeadsTable();
      showToast('Lead deleted', 'error');
    }
  });
}

function getTeamMemberColor(name) {
  const m = TEAM.find(t => t.name === name);
  return m ? m.color : '#64748B';
}

// Search / Filter listeners
setTimeout(() => {
  const ls = $('leadsSearch');
  const sf = $('stageFilter');
  const mf = $('memberFilter');
  if (ls) ls.addEventListener('input', renderLeadsTable);
  if (sf) sf.addEventListener('change', renderLeadsTable);
  if (mf) mf.addEventListener('change', renderLeadsTable);
}, 100);

/* =============================================
   CLIENTS GRID
   ============================================= */

function renderClientsGrid() {
  const grid = $('clientsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  clients.forEach(client => {
    const card = document.createElement('div');
    card.className = 'client-card';
    const color = getLogoColor(client.company);
    const days = daysUntil(client.renewal);
    const renewalClass = days <= 30 ? 'renewal-soon' : '';
    const renewalLabel = days <= 0 ? 'Expired!' : days <= 30 ? `${days}d left` : formatDate(client.renewal);

    card.innerHTML = `
      <div class="client-card-header">
        <div class="client-logo" style="background:${color}">${client.company.charAt(0)}</div>
        <div>
          <div class="client-company">${client.company}</div>
          <div class="client-contact">${client.contact}</div>
        </div>
      </div>
      <div class="client-services">
        ${client.services.map(s => `<span class="service-chip">${s}</span>`).join('')}
      </div>
      <div class="client-stats">
        <div>
          <div class="client-stat-label">Monthly</div>
          <div class="client-stat-value">${formatCurrency(client.billing)}</div>
        </div>
        <div>
          <div class="client-stat-label">Services</div>
          <div class="client-stat-value">${client.services.length}</div>
        </div>
      </div>
      <div class="client-renewal">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        Renewal: <span class="${renewalClass}">${renewalLabel}</span>
      </div>
      <button class="btn-view" data-id="${client.id}">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        View Details
      </button>
    `;
    grid.appendChild(card);
  });

  grid.addEventListener('click', e => {
    const btn = e.target.closest('.btn-view');
    if (btn) {
      const client = clients.find(c => c.id === parseInt(btn.dataset.id));
      if (client) openClientModal(client);
    }
  });
}

/* =============================================
   TASKS BOARD
   ============================================= */

function renderTasksBoard() {
  ['todo','inprogress','completed'].forEach(status => {
    const col = $(`task-col-${status}`);
    const count = $(`task-count-${status}`);
    if (!col) return;
    col.innerHTML = '';
    const filtered = tasks.filter(t => t.status === status);
    if (count) count.textContent = filtered.length;
    filtered.forEach(task => {
      const card = document.createElement('div');
      card.className = 'task-kanban-card';
      card.draggable = true;
      card.dataset.id = task.id;
      card.innerHTML = `
        <div class="task-card-title">${task.title}</div>
        <div style="font-size:11px;color:var(--text-muted);margin-bottom:8px">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${formatDate(task.due)}
        </div>
        <div class="task-card-footer">
          <span class="priority-badge ${task.priority}">${task.priority}</span>
          <span class="task-assignee">${task.assigned}</span>
        </div>
      `;
      col.appendChild(card);
    });
  });
  initTaskDragDrop();
}

/* =============================================
   REPORTS
   ============================================= */

const revenueData = {
  labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  current: [52,48,61,57,73,68,82,79,91,88,96,104],
  prev:    [41,38,44,50,58,54,63,67,70,74,80,88],
};

function renderReports() {
  renderBarChart();
  renderTeamPerf();
  renderTopClients();
}

function renderBarChart() {
  const chart = $('revenueChart');
  const labels = $('revenueLabels');
  if (!chart) return;

  chart.innerHTML = '';
  labels.innerHTML = '';

  const max = Math.max(...revenueData.current, ...revenueData.prev);

  revenueData.labels.forEach((month, i) => {
    const curr = revenueData.current[i];
    const prev = revenueData.prev[i];

    const group = document.createElement('div');
    group.className = 'bar-group';

    const bars = document.createElement('div');
    bars.className = 'bars';

    const b1 = document.createElement('div');
    b1.className = 'bar bar-prev';
    b1.style.height = (prev / max * 140) + 'px';
    b1.title = `2025 ${month}: $${prev}K`;

    const b2 = document.createElement('div');
    b2.className = 'bar bar-current';
    b2.style.height = (curr / max * 140) + 'px';
    b2.title = `2026 ${month}: $${curr}K`;

    bars.appendChild(b1);
    bars.appendChild(b2);
    group.appendChild(bars);
    chart.appendChild(group);

    const lbl = document.createElement('div');
    lbl.className = 'bar-label';
    lbl.textContent = month;
    labels.appendChild(lbl);
  });
}

function renderTeamPerf() {
  const list = $('teamPerfList');
  if (!list) return;
  list.innerHTML = '';

  const perf = [
    { name: 'NIKHIL R.', leads: 14, color: '#2563EB' },
    { name: 'Sam K.', leads: 11, color: '#10B981' },
    { name: 'Maya T.', leads: 10, color: '#F59E0B' },
    { name: 'Ryan P.', leads: 8, color: '#EF4444' },
    { name: 'Kim L.', leads: 7, color: '#8B5CF6' },
  ];

  const max = perf[0].leads;

  perf.forEach(p => {
    const item = document.createElement('div');
    item.className = 'team-perf-item';
    item.innerHTML = `
      <div class="tp-header">
        <div class="tp-name">
          <div class="tp-avatar" style="background:${p.color}">${p.name.charAt(0)}</div>
          ${p.name}
        </div>
        <div class="tp-val">${p.leads} leads</div>
      </div>
      <div class="tp-bar-bg">
        <div class="tp-bar-fill" style="width:${(p.leads/max*100)}%;background:${p.color}"></div>
      </div>
    `;
    list.appendChild(item);
  });
}

function renderTopClients() {
  const list = $('topClientsList');
  if (!list) return;
  list.innerHTML = '';

  const sorted = [...clients].sort((a,b) => b.billing - a.billing).slice(0, 6);
  const max = sorted[0].billing;

  sorted.forEach((client, i) => {
    const item = document.createElement('div');
    item.className = 'top-client-item';
    const color = getLogoColor(client.company);
    item.innerHTML = `
      <div class="tc-rank">${i+1}</div>
      <div class="tc-logo" style="background:${color}">${client.company.charAt(0)}</div>
      <div class="tc-info">
        <div class="tc-name">${client.company}</div>
        <div class="tc-service">${client.services.join(', ')}</div>
      </div>
      <div class="tc-bar-wrapper">
        <div class="tc-bar-bg">
          <div class="tc-bar-fill" style="width:${(client.billing/max*100)}%"></div>
        </div>
      </div>
      <div class="tc-revenue">${formatCurrency(client.billing)}/mo</div>
    `;
    list.appendChild(item);
  });
}

/* =============================================
   SETTINGS
   ============================================= */

function renderSettings() {
  const ml = $('settingsMemberList');
  if (!ml) return;
  ml.innerHTML = '';
  TEAM.forEach(m => {
    const el = document.createElement('div');
    el.className = 'member-item';
    el.innerHTML = `
      <div class="member-av" style="background:${m.color}">${m.initial}</div>
      <div>
        <div class="member-name">${m.full}</div>
        <div class="member-role">${m.role}</div>
      </div>
      <span class="member-tag">Active</span>
    `;
    ml.appendChild(el);
  });
}

/* =============================================
   MODALS — LEAD
   ============================================= */

function openLeadModal(lead = null) {
  const modal = $('leadModal');
  const title = $('leadModalTitle');
  const saveBtn = $('leadModalSave');

  if (lead) {
    title.textContent = 'Edit Lead';
    saveBtn.textContent = 'Save Changes';
    $('leadEditId').value = lead.id;
    $('lCompany').value = lead.company;
    $('lContact').value = lead.contact;
    $('lDeal').value = lead.deal;
    $('lStage').value = lead.stage;
    $('lAssigned').value = lead.assigned;
    $('lStatus').value = lead.status;
    $('lFollowup').value = lead.followup;
  } else {
    title.textContent = 'Add New Lead';
    saveBtn.textContent = 'Add Lead';
    $('leadEditId').value = '';
    $('lCompany').value = '';
    $('lContact').value = '';
    $('lDeal').value = '';
    $('lStage').value = 'New';
    $('lAssigned').value = 'NIKHIL R.';
    $('lStatus').value = 'Warm';
    $('lFollowup').value = '';
  }

  modal.classList.remove('hidden');
}

function closeLeadModal() { $('leadModal').classList.add('hidden'); }

$('leadModalClose').addEventListener('click', closeLeadModal);
$('leadModalCancel').addEventListener('click', closeLeadModal);
$('leadModal').addEventListener('click', e => { if (e.target === $('leadModal')) closeLeadModal(); });

$('leadModalSave').addEventListener('click', () => {
  const company = $('lCompany').value.trim();
  const contact = $('lContact').value.trim();
  if (!company || !contact) { showToast('Company and Contact are required', 'error'); return; }

  const editId = $('leadEditId').value;
  const data = {
    company, contact,
    deal: parseInt($('lDeal').value) || 0,
    stage: $('lStage').value,
    assigned: $('lAssigned').value,
    status: $('lStatus').value,
    followup: $('lFollowup').value,
  };

  if (editId) {
    const i = leads.findIndex(l => l.id === parseInt(editId));
    if (i !== -1) leads[i] = { ...leads[i], ...data };
    showToast('Lead updated!', 'success');
  } else {
    leads.unshift({ id: nextLeadId++, ...data });
    showToast('Lead added!', 'success');
  }

  closeLeadModal();
  if (currentPage === 'leads') renderLeadsTable();
  if (currentPage === 'dashboard') renderPipeline();
});

// Shortcut buttons
$('addLeadBtn').addEventListener('click', () => { $('addDropdown').classList.remove('open'); openLeadModal(); });
$('leadsAddBtn')?.addEventListener('click', () => openLeadModal());
// Dynamic binding handled below

/* =============================================
   MODALS — TASK
   ============================================= */

function openTaskModal() {
  $('taskModal').classList.remove('hidden');
  $('tTitle').value = '';
  $('tDue').value = '';
  $('tPriority').value = 'Medium';
  $('tAssigned').value = 'NIKHIL R.';
  $('tStatus').value = 'todo';
}

function closeTaskModal() { $('taskModal').classList.add('hidden'); }

$('taskModalClose').addEventListener('click', closeTaskModal);
$('taskModalCancel').addEventListener('click', closeTaskModal);
$('taskModal').addEventListener('click', e => { if (e.target === $('taskModal')) closeTaskModal(); });

$('taskModalSave').addEventListener('click', () => {
  const title = $('tTitle').value.trim();
  if (!title) { showToast('Task title is required', 'error'); return; }

  tasks.unshift({
    id: nextTaskId++,
    title,
    due: $('tDue').value,
    priority: $('tPriority').value,
    assigned: $('tAssigned').value,
    status: $('tStatus').value,
  });

  closeTaskModal();
  if (currentPage === 'tasks') renderTasksBoard();
  if (currentPage === 'dashboard') renderDashTasks();
  showToast('Task added!', 'success');
});

$('addTaskBtn').addEventListener('click', () => { $('addDropdown').classList.remove('open'); openTaskModal(); });

// Bind tasks page add button
document.addEventListener('click', e => {
  if (e.target.id === 'tasksAddBtn') openTaskModal();
});

/* =============================================
   MODALS — CLIENT DETAIL
   ============================================= */

function openClientModal(client) {
  const modal = $('clientModal');
  $('clientModalTitle').textContent = client.company;

  const days = daysUntil(client.renewal);
  const renewalColor = days <= 30 ? 'var(--amber)' : 'var(--text-primary)';

  $('clientModalBody').innerHTML = `
    <div class="client-modal-grid">
      <div class="client-modal-stat">
        <div class="cms-label">Contact Person</div>
        <div class="cms-value" style="font-size:15px">${client.contact}</div>
      </div>
      <div class="client-modal-stat">
        <div class="cms-label">Monthly Billing</div>
        <div class="cms-value">${formatCurrency(client.billing)}</div>
      </div>
      <div class="client-modal-stat">
        <div class="cms-label">Active Services</div>
        <div class="cms-value">${client.services.join(', ')}</div>
      </div>
      <div class="client-modal-stat">
        <div class="cms-label">Renewal Date</div>
        <div class="cms-value" style="color:${renewalColor}">${formatDate(client.renewal)}</div>
      </div>
    </div>
    <div style="margin-bottom:16px">
      <div class="form-label" style="margin-bottom:8px">Active Projects</div>
      ${client.services.map((s, i) => `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:var(--bg);border-radius:6px;margin-bottom:6px">
          <span style="font-size:13px;font-weight:600">${s} Campaign Q1 2026</span>
          <span class="stage-badge stage-Won" style="font-size:11px">Active</span>
        </div>
      `).join('')}
    </div>
    <div>
      <div class="form-label" style="margin-bottom:8px">Notes</div>
      <textarea class="notes-area" placeholder="Add a note...">${client.notes || ''}</textarea>
    </div>
  `;

  modal.classList.remove('hidden');
}

$('clientModalClose').addEventListener('click', () => $('clientModal').classList.add('hidden'));
$('clientModalClose2').addEventListener('click', () => $('clientModal').classList.add('hidden'));
$('clientModal').addEventListener('click', e => { if (e.target === $('clientModal')) $('clientModal').classList.add('hidden'); });

/* =============================================
   MODALS — ADD CLIENT
   ============================================= */

function openAddClientModal() {
  $('addClientModal').classList.remove('hidden');
  $('cCompany').value = '';
  $('cContact').value = '';
  $('cBilling').value = '';
  $('cRenewal').value = '';
  $('cServices').value = '';
}

$('addClientModalClose').addEventListener('click', () => $('addClientModal').classList.add('hidden'));
$('addClientModalCancel').addEventListener('click', () => $('addClientModal').classList.add('hidden'));
$('addClientModal').addEventListener('click', e => { if (e.target === $('addClientModal')) $('addClientModal').classList.add('hidden'); });

$('addClientBtn').addEventListener('click', () => { $('addDropdown').classList.remove('open'); openAddClientModal(); });

document.addEventListener('click', e => {
  if (e.target.id === 'clientsAddBtn') openAddClientModal();
});

$('addClientModalSave').addEventListener('click', () => {
  const company = $('cCompany').value.trim();
  if (!company) { showToast('Company name is required', 'error'); return; }

  clients.unshift({
    id: nextClientId++,
    company,
    contact: $('cContact').value.trim() || 'Unknown',
    services: $('cServices').value.split(',').map(s => s.trim()).filter(Boolean) || ['SEO'],
    billing: parseInt($('cBilling').value) || 0,
    renewal: $('cRenewal').value,
    notes: '',
  });

  $('addClientModal').classList.add('hidden');
  if (currentPage === 'clients') renderClientsGrid();
  showToast('Client added!', 'success');
});

/* =============================================
   GLOBAL SEARCH
   ============================================= */

$('globalSearch').addEventListener('input', e => {
  const q = e.target.value.trim();
  if (!q) return;
  // Search navigates to leads and filters
  if (currentPage !== 'leads') {
    navigateTo('leads');
    setTimeout(() => {
      $('leadsSearch').value = q;
      renderLeadsTable();
    }, 50);
  } else {
    $('leadsSearch').value = q;
    renderLeadsTable();
  }
});

/* =============================================
   DYNAMIC BUTTON BINDINGS
   ============================================= */

// Some buttons are in pages rendered dynamically; use event delegation
document.addEventListener('click', e => {
  if (e.target.id === 'leadsAddBtn') openLeadModal();
});

/* =============================================
   INIT
   ============================================= */

navigateTo('dashboard');
