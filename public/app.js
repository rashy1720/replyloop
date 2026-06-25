const state = {
  mode: "fixtures",
  inbox: [],
  store: { reviewQueue: [], runs: [] },
  company: { connectors: [], knowledgeBase: [], rules: [], safetyChecks: [] },
  selectedInboxId: null,
  selectedQueueId: null,
  currentView: "operations",
  query: "",
  queueFilter: "all"
};

const icons = {
  gauge: '<svg viewBox="0 0 24 24"><path d="M12 14l3-3"/><path d="M4 14a8 8 0 1 1 16 0"/><path d="M5 19h14"/></svg>',
  inbox: '<svg viewBox="0 0 24 24"><path d="M4 4h16l2 10v5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-5L4 4Z"/><path d="M2 14h6l2 3h4l2-3h6"/></svg>',
  queue: '<svg viewBox="0 0 24 24"><path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/></svg>',
  history: '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v6h6"/><path d="M12 7v5l3 2"/></svg>',
  plug: '<svg viewBox="0 0 24 24"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M6 8h12v4a6 6 0 0 1-12 0V8Z"/></svg>',
  sliders: '<svg viewBox="0 0 24 24"><path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M2 14h4"/><path d="M10 8h4"/><path d="M18 16h4"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
  rotate: '<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M6 4l15 8-15 8V4Z"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  bell: '<svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  refresh: '<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 0 1-15.5 6.2"/><path d="M3 12A9 9 0 0 1 18.5 5.8"/><path d="M21 3v6h-6"/><path d="M3 21v-6h6"/></svg>',
  filter: '<svg viewBox="0 0 24 24"><path d="M22 3H2l8 9.5V20l4 2v-9.5L22 3Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/><path d="m22 6-10 7L2 6"/></svg>',
  list: '<svg viewBox="0 0 24 24"><path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/></svg>',
  link: '<svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15Z"/></svg>',
  upload: '<svg viewBox="0 0 24 24"><path d="M12 16V3"/><path d="m7 8 5-5 5 5"/><path d="M20 16v4H4v-4"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v5"/><path d="M14 11v5"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m20 6-11 11-5-5"/></svg>',
  edit: '<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"/></svg>',
  skip: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m5.7 5.7 12.6 12.6"/></svg>',
  warning: '<svg viewBox="0 0 24 24"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>'
};

const intentLabels = {
  interested: "Interested",
  question: "Question",
  objection: "Concern",
  not_now: "Later",
  referral: "Referral",
  wrong_person: "Wrong person",
  unsubscribe: "Unsubscribe",
  auto_reply: "Auto reply",
  other: "Other"
};

const statusLabels = {
  new: "New",
  drafted: "Ready",
  edited: "Edited",
  needs_review: "Review",
  approved: "Approved",
  skipped: "Skipped"
};

const checkLabels = {
  pass: "Looks good",
  revise: "Needs fix",
  escalate: "Review",
  skipped: "Skipped"
};

const stageLabels = {
  Ingest: "Found email",
  Resolve: "Matched person",
  Triage: "Understood need",
  Write: "Wrote draft",
  Critique: "Checked draft",
  Commit: "Saved for review"
};

const els = {};

document.addEventListener("DOMContentLoaded", async () => {
  cacheElements();
  hydrateIcons();
  bindEvents();
  showScreen("operations", { scroll: false });
  await refreshAll();
});

function cacheElements() {
  Object.assign(els, {
    runButton: document.querySelector("#runButton"),
    resetButton: document.querySelector("#resetButton"),
    refreshButton: document.querySelector("#refreshButton"),
    searchInput: document.querySelector("#searchInput"),
    summaryStrip: document.querySelector(".summary-strip"),
    contentGrid: document.querySelector(".content-grid"),
    setupGrid: document.querySelector(".setup-grid"),
    inboxPanel: document.querySelector(".inbox-panel"),
    tracePanel: document.querySelector(".trace-panel"),
    queuePanel: document.querySelector(".queue-panel"),
    detailPanel: document.querySelector(".detail-panel"),
    appsPanel: document.querySelector("#appsPanel"),
    knowledgePanel: document.querySelector("#knowledgePanel"),
    historyPanel: document.querySelector("#historyPanel"),
    rulesPanel: document.querySelector("#rulesPanel"),
    qaPanel: document.querySelector("#qaPanel"),
    inboxList: document.querySelector("#inboxList"),
    inboxCount: document.querySelector("#inboxCount"),
    inboxSubtitle: document.querySelector("#inboxSubtitle"),
    metricNew: document.querySelector("#metricNew"),
    metricDrafted: document.querySelector("#metricDrafted"),
    metricReview: document.querySelector("#metricReview"),
    metricApproved: document.querySelector("#metricApproved"),
    queueCount: document.querySelector("#queueCount"),
    queueSubtitle: document.querySelector("#queueSubtitle"),
    queueBody: document.querySelector("#queueBody"),
    traceList: document.querySelector("#traceList"),
    traceSubtitle: document.querySelector("#traceSubtitle"),
    runStatus: document.querySelector("#runStatus"),
    detailTitle: document.querySelector("#detailTitle"),
    detailMeta: document.querySelector("#detailMeta"),
    factIntent: document.querySelector("#factIntent"),
    factConfidence: document.querySelector("#factConfidence"),
    confidenceBar: document.querySelector("#confidenceBar"),
    factQa: document.querySelector("#factQa"),
    factConnector: document.querySelector("#factConnector"),
    factRationale: document.querySelector("#factRationale"),
    originalPreview: document.querySelector("#originalPreview"),
    draftEditor: document.querySelector("#draftEditor"),
    toneSelect: document.querySelector("#toneSelect"),
    wordCount: document.querySelector("#wordCount"),
    saveState: document.querySelector("#saveState"),
    activityList: document.querySelector("#activityList"),
    approveButton: document.querySelector("#approveButton"),
    editButton: document.querySelector("#editButton"),
    skipButton: document.querySelector("#skipButton"),
    viewOriginalButton: document.querySelector("#viewOriginalButton"),
    filterButton: document.querySelector("#filterButton"),
    filterMenu: document.querySelector("#filterMenu"),
    notificationButton: document.querySelector("#notificationButton"),
    notificationMenu: document.querySelector("#notificationMenu"),
    connectorSummary: document.querySelector("#connectorSummary"),
    connectorList: document.querySelector("#connectorList"),
    knowledgeCount: document.querySelector("#knowledgeCount"),
    knowledgeList: document.querySelector("#knowledgeList"),
    kbFileInput: document.querySelector("#kbFileInput"),
    kbUploadButton: document.querySelector("#kbUploadButton"),
    kbTitleInput: document.querySelector("#kbTitleInput"),
    kbTextInput: document.querySelector("#kbTextInput"),
    kbAddTextButton: document.querySelector("#kbAddTextButton"),
    kbSampleButton: document.querySelector("#kbSampleButton"),
    runHistoryList: document.querySelector("#runHistoryList"),
    rulesList: document.querySelector("#rulesList"),
    safetyList: document.querySelector("#safetyList"),
    toast: document.querySelector("#toast")
  });
}

function hydrateIcons() {
  document.querySelectorAll("[data-icon]").forEach((node) => {
    node.innerHTML = icons[node.dataset.icon] || "";
  });
}

function bindEvents() {
  document.querySelectorAll(".mode-button").forEach((button) => {
    button.addEventListener("click", async () => {
      state.mode = button.dataset.mode;
      document.querySelectorAll(".mode-button").forEach((item) => item.classList.toggle("active", item === button));
      await refreshAll();
    });
  });

  document.querySelectorAll(".nav-item[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      showScreen(button.dataset.view);
    });
  });

  els.runButton.addEventListener("click", runBatch);
  els.refreshButton.addEventListener("click", refreshAll);
  els.resetButton.addEventListener("click", resetDemo);
  els.searchInput.addEventListener("input", () => {
    state.query = els.searchInput.value.trim().toLowerCase();
    render();
  });
  els.approveButton.addEventListener("click", () => patchSelected({ status: "approved" }));
  els.skipButton.addEventListener("click", () => patchSelected({ status: "skipped" }));
  els.editButton.addEventListener("click", () => els.draftEditor.focus());
  els.filterButton.addEventListener("click", toggleFilterMenu);
  document.querySelectorAll(".filter-option").forEach((button) => {
    button.addEventListener("click", () => setQueueFilter(button.dataset.filter));
  });
  document.querySelectorAll("[data-format]").forEach((button) => {
    button.addEventListener("click", () => applyEditorCommand(button.dataset.format));
  });
  els.toneSelect.addEventListener("change", applyTone);
  els.notificationButton?.addEventListener("click", toggleNotifications);
  els.viewOriginalButton.addEventListener("click", () => {
    showScreen("inbox");
  });
  els.draftEditor.addEventListener("input", debounce(saveDraftEdit, 500));
  els.connectorList.addEventListener("click", handleConnectorClick);
  els.kbUploadButton.addEventListener("click", () => els.kbFileInput.click());
  els.kbFileInput.addEventListener("change", handleKnowledgeFiles);
  els.kbAddTextButton.addEventListener("click", addKnowledgeText);
  els.kbSampleButton.addEventListener("click", addSampleKnowledge);
  els.knowledgeList.addEventListener("click", handleKnowledgeClick);
}

async function refreshAll() {
  const [store, inbox, company] = await Promise.all([
    fetchJson("/api/store"),
    fetchJson(`/api/inbox?mode=${encodeURIComponent(state.mode)}`),
    fetchJson("/api/company")
  ]);
  state.store = store;
  state.inbox = inbox;
  state.company = company;
  if (!state.selectedInboxId && inbox[0]) state.selectedInboxId = inbox[0].id;
  if (!state.selectedQueueId && store.reviewQueue[0]) state.selectedQueueId = store.reviewQueue[0].id;
  render();
}

async function runBatch() {
  els.runButton.disabled = true;
  els.runButton.querySelector("span:last-child").textContent = "Processing...";
  try {
    const result = await fetchJson("/api/run", {
      method: "POST",
      body: JSON.stringify({ mode: state.mode })
    });
    await refreshAll();
    if (result.items[0]) {
      state.selectedQueueId = result.items[0].id;
      state.selectedInboxId = result.items[0].replyId;
    }
    render();
    showScreen("queue");
  } finally {
    els.runButton.disabled = false;
    els.runButton.querySelector("span:last-child").textContent = "Process replies";
  }
}

async function resetDemo() {
  await fetchJson("/api/reset", { method: "POST" });
  state.selectedInboxId = null;
  state.selectedQueueId = null;
  await refreshAll();
  showScreen("operations");
}

function render() {
  const filteredInbox = filterInbox();
  const filteredQueue = filterQueue();
  const selectedInbox = state.inbox.find((item) => item.id === state.selectedInboxId) || filteredInbox[0] || state.inbox[0] || null;
  const selectedQueue =
    state.store.reviewQueue.find((item) => item.id === state.selectedQueueId) ||
    state.store.reviewQueue.find((item) => item.replyId === selectedInbox?.id) ||
    filteredQueue[0] ||
    null;

  renderInbox(filteredInbox, selectedInbox);
  renderQueue(filteredQueue, selectedQueue);
  renderTrace(selectedQueue);
  renderDetail(selectedInbox, selectedQueue);
  renderMetrics();
  renderFilterState();
  renderCompanySetup();
}

function renderMetrics() {
  const rows = state.store.reviewQueue;
  els.metricNew.textContent = String(state.inbox.filter((item) => !item.processed).length);
  els.metricDrafted.textContent = String(rows.filter((item) => item.status === "drafted" || item.status === "edited").length);
  els.metricReview.textContent = String(rows.filter((item) => item.status === "needs_review").length);
  els.metricApproved.textContent = String(rows.filter((item) => item.status === "approved").length);
}

function renderInbox(items, selected) {
  els.inboxCount.textContent = String(state.inbox.filter((item) => !item.processed).length);
  els.inboxSubtitle.textContent = `${state.inbox.length} replies`;
  els.inboxList.innerHTML = "";

  for (const item of items) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `inbox-item ${item.processed ? "processed" : ""} ${item.id === selected?.id ? "selected" : ""}`;
    button.innerHTML = `
      <span class="initials">${initials(item.lead.firstName, item.lead.lastName)}</span>
      <span class="inbox-copy">
        <span class="sender-line">
          <span class="sender">${escapeHtml(item.lead.firstName)} ${escapeHtml(item.lead.lastName)}</span>
          <span class="time">${formatTime(item.receivedAt)}</span>
        </span>
        <span class="subject">${escapeHtml(item.subject)}</span>
        <span class="snippet">${escapeHtml(item.body)}</span>
        <span class="inbox-meta-line">
          <span class="inbox-source">${escapeHtml(item.source)}</span>
          ${item.processed ? `<span class="badge ${statusClass(item.status)}">${statusLabel(item.status)}</span>` : `<span class="badge">New</span>`}
        </span>
      </span>
    `;
    button.addEventListener("click", () => {
      state.selectedInboxId = item.id;
      if (item.queueItemId) state.selectedQueueId = item.queueItemId;
      render();
    });
    els.inboxList.appendChild(button);
  }
}

function renderQueue(items, selected) {
  els.queueCount.textContent = String(state.store.reviewQueue.length);
  els.queueSubtitle.textContent = state.queueFilter === "all" ? `${state.store.reviewQueue.length} drafts` : `${items.length} ${filterLabel(state.queueFilter)}`;
  els.queueBody.innerHTML = "";

  if (!items.length) {
    els.queueBody.innerHTML = `<tr><td colspan="5">No drafts yet.</td></tr>`;
    return;
  }

  for (const item of items) {
    const tr = document.createElement("tr");
    tr.className = item.id === selected?.id ? "selected" : "";
    tr.innerHTML = `
      <td>
        <div class="lead-cell">
          <span class="initials">${initials(item.lead.firstName, item.lead.lastName)}</span>
          <span>
            <strong>${escapeHtml(item.lead.firstName)} ${escapeHtml(item.lead.lastName)}</strong>
            <span>${escapeHtml(item.lead.company)}</span>
          </span>
        </div>
      </td>
      <td>${escapeHtml(intentLabel(item.intent))}</td>
      <td><span class="qa-chip ${item.qaVerdict === "pass" ? "pass" : "review"}">${escapeHtml(checkLabel(item.qaVerdict))}</span></td>
      <td><span class="status-chip ${statusClass(item.status)}">${escapeHtml(statusLabel(item.status))}</span></td>
      <td>
        <div class="row-actions">
          <button class="row-action" title="Approve" ${!item.draft ? "disabled" : ""} data-action="approve">${icons.check}</button>
          <button class="row-action" title="Edit" ${!item.draft ? "disabled" : ""} data-action="edit">${icons.edit}</button>
          <button class="row-action" title="Skip" data-action="skip">${icons.skip}</button>
        </div>
      </td>
    `;
    tr.addEventListener("click", () => {
      state.selectedQueueId = item.id;
      state.selectedInboxId = item.replyId;
      render();
    });
    tr.querySelector('[data-action="approve"]')?.addEventListener("click", (event) => {
      event.stopPropagation();
      state.selectedQueueId = item.id;
      patchSelected({ status: "approved" });
    });
    tr.querySelector('[data-action="edit"]')?.addEventListener("click", (event) => {
      event.stopPropagation();
      state.selectedQueueId = item.id;
      render();
      els.draftEditor.focus();
    });
    tr.querySelector('[data-action="skip"]')?.addEventListener("click", (event) => {
      event.stopPropagation();
      state.selectedQueueId = item.id;
      patchSelected({ status: "skipped" });
    });
    els.queueBody.appendChild(tr);
  }
}

function renderTrace(selectedQueue) {
  const latestRun = state.store.runs?.[0];
  els.runStatus.textContent = latestRun ? "Completed" : "Idle";
  els.traceSubtitle.textContent = selectedQueue ? `${selectedQueue.lead.firstName}'s reply` : "Waiting";
  els.traceList.innerHTML = "";

  const trace = selectedQueue?.trace || latestRun?.trace?.slice(0, 8) || [];
  if (!trace.length) {
    els.traceList.innerHTML = `
      <div class="trace-item">
        <span class="trace-dot skipped">${icons.history}</span>
        <span>
          <span class="trace-title">Waiting<time>--</time></span>
          <span class="trace-message">Process replies to see each step.</span>
        </span>
      </div>
    `;
    return;
  }

  for (const event of trace) {
    const item = document.createElement("div");
    item.className = "trace-item";
    item.innerHTML = `
      <span class="trace-dot ${event.status}">${event.status === "revise" || event.status === "escalate" ? icons.warning : icons.check}</span>
      <span>
        <span class="trace-title">${escapeHtml(stageLabel(event.stage))}<time>${formatTime(event.at)}</time></span>
        <span class="trace-message">${escapeHtml(event.message)}</span>
      </span>
    `;
    els.traceList.appendChild(item);
  }
}

function renderDetail(selectedInbox, selectedQueue) {
  const queue = selectedQueue;
  const inbox = selectedInbox || state.inbox.find((item) => item.id === queue?.replyId);

  els.originalPreview.textContent = inbox?.body || queue?.original?.body || "Select an inbox message to preview it.";
  els.detailTitle.textContent = queue
    ? `Draft for ${queue.lead.firstName} ${queue.lead.lastName}`.trim()
    : inbox
      ? `Inbox: ${inbox.lead.firstName} ${inbox.lead.lastName}`.trim()
      : "Selected draft";
  els.detailMeta.textContent = queue
    ? `${queue.lead.email} / ${intentLabel(queue.intent)}`
    : inbox
      ? `${inbox.from} / ${formatTime(inbox.receivedAt)}`
      : "No draft selected";

  els.factIntent.textContent = queue ? intentLabel(queue.intent) : inbox?.intent ? intentLabel(inbox.intent) : "-";
  els.factConfidence.textContent = queue ? `${Math.round(queue.confidence * 100)}%` : "-";
  els.confidenceBar.style.width = queue ? `${Math.round(queue.confidence * 100)}%` : "0%";
  els.factQa.textContent = queue ? checkLabel(queue.qaVerdict) : "-";
  els.factConnector.textContent = sourceLabel(queue?.source || inbox?.source || "-");
  els.factRationale.textContent = queue?.rationale || "Select a draft to review it.";
  els.draftEditor.value = queue?.draft || "";
  els.draftEditor.disabled = !queue?.draft;
  els.toneSelect.value = queue?.tone || "Professional";
  els.wordCount.textContent = `${wordCount(els.draftEditor.value)} words`;
  els.saveState.textContent = queue?.draft ? "Saved" : "No draft";
  els.approveButton.disabled = !queue?.draft;
  els.editButton.disabled = !queue?.draft;
  els.skipButton.disabled = !queue;
  renderActivity(queue);
}

function renderActivity(queue) {
  els.activityList.innerHTML = "";
  const activity = queue
    ? [
        ["Email found", queue.original.receivedAt],
        ["Need identified", queue.createdAt],
        [`Draft ${queue.revisionCount ? "updated" : "written"}`, queue.updatedAt],
        [`Draft check: ${checkLabel(queue.qaVerdict)}`, queue.updatedAt]
      ]
    : [["No activity", new Date().toISOString()]];

  for (const [label, at] of activity) {
    const div = document.createElement("div");
    div.className = "activity-item";
    div.innerHTML = `<span class="icon">${label.includes("check") ? icons.shield : icons.check}</span><span><strong>${escapeHtml(label)}</strong><br><span>${formatTime(at)}</span></span>`;
    els.activityList.appendChild(div);
  }
}

function renderFilterState() {
  const active = document.querySelector(`.filter-option[data-filter="${state.queueFilter}"]`);
  document.querySelectorAll(".filter-option").forEach((button) => button.classList.toggle("active", button === active));
  els.filterButton?.setAttribute("aria-expanded", String(!els.filterMenu.classList.contains("hidden")));
}

function renderCompanySetup() {
  renderConnectors();
  renderKnowledgeBase();
  renderRunHistory();
  renderSimpleList(els.rulesList, state.company.rules || []);
  renderSimpleList(els.safetyList, state.company.safetyChecks || []);
}

function renderConnectors() {
  const connectors = state.company.connectors || [];
  const connected = connectors.filter((connector) => connector.status === "connected").length;
  els.connectorSummary.textContent = `${connected} connected`;
  els.connectorList.innerHTML = "";

  for (const connector of connectors) {
    const card = document.createElement("article");
    card.className = `connector-card ${connector.status}`;
    const isConnected = connector.status === "connected";
    card.innerHTML = `
      <div>
        <span class="connector-category">${escapeHtml(connector.category)}</span>
        <h3>${escapeHtml(connector.name)}</h3>
        <p>${escapeHtml(connector.description)}</p>
        <span class="connector-sync">${isConnected ? `Last sync: ${connector.lastSyncAt ? formatTime(connector.lastSyncAt) : "Ready"}` : "Not connected"}</span>
      </div>
      <div class="connector-actions">
        <span class="badge ${isConnected ? "green" : "neutral"}">${isConnected ? "Connected" : "Available"}</span>
        <button class="secondary-button" type="button" data-connector-id="${escapeHtml(connector.id)}" data-connector-action="${isConnected ? "sync" : "connect"}">
          <span class="icon">${isConnected ? icons.refresh : icons.plug}</span>
          <span>${isConnected ? "Sync" : "Connect"}</span>
        </button>
        ${isConnected ? `<button class="text-button" type="button" data-connector-id="${escapeHtml(connector.id)}" data-connector-action="disconnect">Disconnect</button>` : ""}
      </div>
    `;
    els.connectorList.appendChild(card);
  }
}

function renderKnowledgeBase() {
  const items = state.company.knowledgeBase || [];
  els.knowledgeCount.textContent = String(items.length);
  els.knowledgeList.innerHTML = "";

  if (!items.length) {
    els.knowledgeList.innerHTML = `<div class="empty-state">No knowledge added yet.</div>`;
    return;
  }

  for (const item of items) {
    const row = document.createElement("article");
    row.className = "knowledge-item";
    row.innerHTML = `
      <div>
        <span class="connector-category">${escapeHtml(item.type)} / ${escapeHtml(item.source)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.summary)}</p>
        <span class="connector-sync">${Number(item.characters || 0).toLocaleString()} characters / added ${formatDate(item.createdAt)}</span>
      </div>
      <button class="row-action" type="button" title="Remove" data-knowledge-delete="${escapeHtml(item.id)}">${icons.trash}</button>
    `;
    els.knowledgeList.appendChild(row);
  }
}

function renderRunHistory() {
  const runs = state.store.runs || [];
  if (!runs.length) {
    els.runHistoryList.innerHTML = `<div class="empty-state">No runs yet. Process replies to create a run.</div>`;
    return;
  }
  els.runHistoryList.innerHTML = runs
    .slice(0, 5)
    .map(
      (run) => `
        <div class="simple-item">
          <span class="icon">${icons.history}</span>
          <span>
            <strong>${formatDate(run.startedAt || run.createdAt)} at ${formatTime(run.startedAt || run.createdAt)}</strong><br>
            <span>${run.processed || 0} processed / ${run.drafted || 0} drafts / ${run.skipped || 0} skipped</span>
          </span>
        </div>
      `
    )
    .join("");
}

function renderSimpleList(container, items) {
  container.innerHTML = items
    .map(
      (item) => `
        <div class="simple-item">
          <span class="icon">${icons.check}</span>
          <span>${escapeHtml(item)}</span>
        </div>
      `
    )
    .join("");
}

function toggleFilterMenu() {
  els.filterMenu.classList.toggle("hidden");
  renderFilterState();
}

function setQueueFilter(filter) {
  state.queueFilter = filter || "all";
  els.filterMenu.classList.add("hidden");
  render();
  showToast(`Showing ${filterLabel(state.queueFilter)} drafts`);
}

function toggleNotifications() {
  els.notificationMenu.classList.toggle("hidden");
}

function applyEditorCommand(command) {
  if (!state.selectedQueueId || els.draftEditor.disabled) {
    showToast("Select a draft before editing.");
    return;
  }

  const textarea = els.draftEditor;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const selected = textarea.value.slice(start, end);
  let replacement = selected;

  if (command === "bold") replacement = `**${selected || "important point"}**`;
  if (command === "italic") replacement = `*${selected || "friendly note"}*`;
  if (command === "list") replacement = selected ? selected.split("\n").map((line) => `- ${line}`).join("\n") : "- First point\n- Second point";
  if (command === "link") replacement = `[${selected || "helpful link"}](https://example.com)`;

  textarea.value = `${textarea.value.slice(0, start)}${replacement}${textarea.value.slice(end)}`;
  textarea.focus();
  textarea.setSelectionRange(start + replacement.length, start + replacement.length);
  saveDraftEdit();
}

async function applyTone() {
  if (!state.selectedQueueId) {
    showToast("Select a draft before changing tone.");
    return;
  }
  await patchSelected({ tone: els.toneSelect.value });
  showToast(`Tone set to ${els.toneSelect.value}`);
}

async function handleConnectorClick(event) {
  const button = event.target.closest("[data-connector-action]");
  if (!button) return;
  const action = button.dataset.connectorAction;
  const id = button.dataset.connectorId;
  const connector = await fetchJson("/api/connector", {
    method: "POST",
    body: JSON.stringify({ id, action })
  });
  state.company = await fetchJson("/api/company");
  renderCompanySetup();
  showToast(`${connector.name} ${action === "disconnect" ? "disconnected" : action === "sync" ? "synced" : "connected"}`);
}

async function handleKnowledgeFiles() {
  const files = Array.from(els.kbFileInput.files || []);
  if (!files.length) return;

  for (const file of files) {
    const text = await readFilePreview(file);
    await fetchJson("/api/knowledge", {
      method: "POST",
      body: JSON.stringify({
        title: file.name,
        type: fileTypeLabel(file.name),
        source: "Upload",
        summary: text || `${file.name} was uploaded for answer guidance.`,
        characters: file.size
      })
    });
  }

  els.kbFileInput.value = "";
  state.company = await fetchJson("/api/company");
  renderCompanySetup();
  showToast(`${files.length} file${files.length === 1 ? "" : "s"} added to knowledge base`);
}

async function addKnowledgeText() {
  const summary = els.kbTextInput.value.trim();
  if (!summary) {
    showToast("Paste knowledge text before adding it.");
    return;
  }

  await fetchJson("/api/knowledge", {
    method: "POST",
    body: JSON.stringify({
      title: els.kbTitleInput.value.trim() || "Team note",
      type: "Note",
      source: "Manual",
      summary,
      characters: summary.length
    })
  });
  els.kbTitleInput.value = "";
  els.kbTextInput.value = "";
  state.company = await fetchJson("/api/company");
  renderCompanySetup();
  showToast("Knowledge added");
}

async function addSampleKnowledge() {
  await fetchJson("/api/knowledge", {
    method: "POST",
    body: JSON.stringify({
      title: "Support response rules",
      type: "Guide",
      source: "Sample",
      summary: "When customers ask for pricing, confirm their team size and current workflow before promising discounts. Keep answers short and ask one clear next question.",
      characters: 147
    })
  });
  state.company = await fetchJson("/api/company");
  renderCompanySetup();
  showToast("Sample knowledge added");
}

async function handleKnowledgeClick(event) {
  const button = event.target.closest("[data-knowledge-delete]");
  if (!button) return;
  await fetchJson("/api/knowledge/delete", {
    method: "POST",
    body: JSON.stringify({ id: button.dataset.knowledgeDelete })
  });
  state.company = await fetchJson("/api/company");
  renderCompanySetup();
  showToast("Knowledge removed");
}

async function patchSelected(patch) {
  if (!state.selectedQueueId) return;
  await fetchJson("/api/item", {
    method: "POST",
    body: JSON.stringify({ id: state.selectedQueueId, patch })
  });
  await refreshAll();
}

async function saveDraftEdit() {
  if (!state.selectedQueueId) return;
  els.saveState.textContent = "Saving";
  await fetchJson("/api/item", {
    method: "POST",
    body: JSON.stringify({ id: state.selectedQueueId, patch: { draft: els.draftEditor.value, status: "edited" } })
  });
  els.saveState.textContent = "Saved";
  els.wordCount.textContent = `${wordCount(els.draftEditor.value)} words`;
  await refreshAll();
}

function filterInbox() {
  if (!state.query) return state.inbox;
  return state.inbox.filter((item) =>
    [item.from, item.subject, item.body, item.lead.firstName, item.lead.lastName, item.lead.company]
      .join(" ")
      .toLowerCase()
      .includes(state.query)
  );
}

function filterQueue() {
  const byStatus = state.store.reviewQueue.filter((item) => {
    if (state.queueFilter === "ready") return item.status === "drafted" || item.status === "edited";
    if (state.queueFilter === "attention") return item.status === "needs_review";
    if (state.queueFilter === "approved") return item.status === "approved";
    if (state.queueFilter === "skipped") return item.status === "skipped";
    return true;
  });
  if (!state.query) return byStatus;
  return byStatus.filter((item) =>
    [item.lead.email, item.lead.firstName, item.lead.lastName, item.lead.company, item.intent, item.status]
      .join(" ")
      .toLowerCase()
      .includes(state.query)
  );
}

function showScreen(view = "operations", options = {}) {
  state.currentView = view;
  document.body.dataset.view = view;

  document.querySelectorAll(".nav-item[data-view]").forEach((item) => {
    item.classList.toggle("active", item.dataset.view === view);
  });

  const contentViews = ["operations", "inbox", "queue"];
  const setupViews = ["history", "connectors", "knowledge", "rules", "qa"];
  const screenMap = {
    operations: [els.tracePanel],
    inbox: [els.inboxPanel],
    queue: [els.queuePanel, els.detailPanel],
    history: [els.historyPanel],
    connectors: [els.appsPanel],
    knowledge: [els.knowledgePanel],
    rules: [els.rulesPanel],
    qa: [els.qaPanel]
  };

  const allScreens = [
    els.inboxPanel,
    els.tracePanel,
    els.queuePanel,
    els.detailPanel,
    els.appsPanel,
    els.knowledgePanel,
    els.historyPanel,
    els.rulesPanel,
    els.qaPanel
  ];

  els.summaryStrip.classList.toggle("screen-hidden", view !== "operations");
  els.contentGrid.classList.toggle("screen-hidden", !contentViews.includes(view));
  els.setupGrid.classList.toggle("screen-hidden", !setupViews.includes(view));

  const visible = new Set(screenMap[view] || screenMap.operations);
  allScreens.forEach((screen) => screen?.classList.toggle("screen-hidden", !visible.has(screen)));

  if (options.scroll !== false) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    headers: { "content-type": "application/json" },
    ...options
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

function initials(first = "", last = "") {
  return `${first[0] || ""}${last[0] || ""}`.toUpperCase() || "RL";
}

function humanize(value = "") {
  return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function intentLabel(intent = "") {
  return intentLabels[intent] || humanize(intent);
}

function statusLabel(status = "") {
  return statusLabels[status] || humanize(status);
}

function checkLabel(check = "") {
  return checkLabels[check] || humanize(check);
}

function stageLabel(stage = "") {
  return stageLabels[stage] || stage;
}

function sourceLabel(source = "") {
  return source
    .replace("Fixture inbox", "Demo inbox")
    .replace("Gmail connector", "Gmail account")
    .replace("Browser assist", "Browser helper");
}

function filterLabel(filter = "all") {
  return {
    all: "all",
    ready: "ready",
    attention: "needs review",
    approved: "approved",
    skipped: "skipped"
  }[filter] || "all";
}

function statusClass(status = "") {
  if (status === "needs_review") return "amber";
  if (status === "approved" || status === "drafted" || status === "edited") return "green";
  if (status === "skipped") return "neutral";
  return "";
}

function formatTime(value) {
  if (!value) return "--";
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(value));
}

function formatDate(value) {
  if (!value) return "--";
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric"
  }).format(new Date(value));
}

function wordCount(text) {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

function fileTypeLabel(name = "") {
  const ext = name.split(".").pop()?.toLowerCase();
  if (!ext || ext === name) return "File";
  if (ext === "md" || ext === "txt") return "Doc";
  if (ext === "csv") return "Sheet";
  if (ext === "json") return "Data";
  if (ext === "pdf") return "PDF";
  if (ext === "doc" || ext === "docx") return "Word";
  return ext.toUpperCase();
}

function readFilePreview(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || "").trim().slice(0, 800));
    reader.onerror = () => resolve("");
    reader.readAsText(file.slice(0, 6000));
  });
}

let toastTimer;
function showToast(message) {
  if (!els.toast) return;
  els.toast.textContent = message;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 2600);
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function debounce(fn, wait) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), wait);
  };
}
