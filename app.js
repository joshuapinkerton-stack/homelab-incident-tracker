const severities = ["Low", "Medium", "High", "Critical"];
const statuses = ["Open", "Monitoring", "Resolved"];

const sampleIncidents = [
  {
    id: "INC-1001",
    title: "Pi-hole DNS outage",
    affectedSystem: "Pi-hole DNS",
    category: "DNS",
    severity: "Critical",
    status: "Monitoring",
    openedAt: "2026-04-22T18:20:00",
    updatedAt: "2026-04-22T19:05:00",
    closedAt: "",
    summary: "Home network clients could not resolve local or public domains after a blocklist gravity update.",
    rootCause: "The gravity database was corrupted during an interrupted update, causing FTL to fail health checks.",
    resolution: "Rebuilt gravity database, restarted pihole-FTL, and pointed DHCP option 6 to the backup resolver while monitoring.",
    prevention: "Schedule gravity updates outside maintenance windows and keep the router fallback resolver documented.",
    tags: ["dns", "pihole", "dhcp"]
  },
  {
    id: "INC-1002",
    title: "Ubuntu VM failed after update",
    affectedSystem: "Ubuntu Lab VM",
    category: "Linux",
    severity: "High",
    status: "Resolved",
    openedAt: "2026-04-18T21:10:00",
    updatedAt: "2026-04-18T22:35:00",
    closedAt: "2026-04-18T22:35:00",
    summary: "A lab VM dropped to emergency mode after unattended package upgrades and did not come back online.",
    rootCause: "A stale disk UUID remained in /etc/fstab after a storage migration.",
    resolution: "Booted into recovery, corrected the UUID in fstab, verified mounts, and rebooted cleanly.",
    prevention: "Use blkid checks after disk changes and snapshot VMs before unattended upgrade windows.",
    tags: ["ubuntu", "fstab", "vm"]
  },
  {
    id: "INC-1003",
    title: "Minecraft server lag spike",
    affectedSystem: "Minecraft Survival Server",
    category: "Game Server",
    severity: "Medium",
    status: "Open",
    openedAt: "2026-04-26T16:42:00",
    updatedAt: "2026-04-26T17:14:00",
    closedAt: "",
    summary: "Players reported rubber-banding and delayed block updates during peak usage.",
    rootCause: "World autosaves and a backup job overlapped, saturating disk IO on the host.",
    resolution: "Moved backups to a later schedule and reduced autosave frequency while checking TPS.",
    prevention: "Add resource monitoring alerts and document maintenance windows for player-facing services.",
    tags: ["minecraft", "performance", "backup"]
  },
  {
    id: "INC-1004",
    title: "Docker container restart loop",
    affectedSystem: "Home Assistant Container",
    category: "Containers",
    severity: "High",
    status: "Resolved",
    openedAt: "2026-04-12T07:55:00",
    updatedAt: "2026-04-12T08:28:00",
    closedAt: "2026-04-12T08:28:00",
    summary: "Home Assistant entered a restart loop after a container image refresh.",
    rootCause: "The new image expected a config key that was missing from the existing volume.",
    resolution: "Pinned the prior image, added the missing config key, then upgraded again successfully.",
    prevention: "Read release notes before image updates and keep known-good compose files in version control.",
    tags: ["docker", "compose", "home-assistant"]
  },
  {
    id: "INC-1005",
    title: "Nginx reverse proxy misconfiguration",
    affectedSystem: "Nginx Proxy",
    category: "Web Proxy",
    severity: "Medium",
    status: "Monitoring",
    openedAt: "2026-04-28T20:30:00",
    updatedAt: "2026-04-28T21:20:00",
    closedAt: "",
    summary: "External access to a dashboard returned 502 after a proxy config change.",
    rootCause: "The upstream port was updated in Docker Compose but the Nginx location block still pointed at the old port.",
    resolution: "Updated the proxy_pass target, tested nginx configuration, and reloaded the service.",
    prevention: "Keep service ports in a shared notes file and validate config before reloads.",
    tags: ["nginx", "proxy", "502"]
  },
  {
    id: "INC-1006",
    title: "DNS records missing after zone file edit",
    affectedSystem: "Bind9 Lab DNS",
    category: "DNS",
    severity: "High",
    status: "Resolved",
    openedAt: "2026-04-30T09:15:00",
    updatedAt: "2026-04-30T09:48:00",
    closedAt: "2026-04-30T09:48:00",
    summary: "Internal hostnames stopped resolving after a manual zone file update for the lab domain.",
    rootCause: "The zone serial number was not incremented, so secondary DNS servers kept serving stale records.",
    resolution: "Incremented the serial, validated the zone with named-checkzone, and reloaded Bind9.",
    prevention: "Use a zone edit checklist and validate serial changes before reloading DNS.",
    tags: ["dns", "bind9", "zone-file"]
  },
  {
    id: "INC-1007",
    title: "VM snapshot filled datastore",
    affectedSystem: "Proxmox VM Storage",
    category: "VMs",
    severity: "Critical",
    status: "Monitoring",
    openedAt: "2026-05-01T06:40:00",
    updatedAt: "2026-05-01T07:25:00",
    closedAt: "",
    summary: "Several lab VMs paused after the storage pool reached full capacity during snapshot retention.",
    rootCause: "Old snapshots were retained longer than expected and consumed the remaining datastore space.",
    resolution: "Removed expired snapshots, expanded free space, and restarted affected VMs after filesystem checks.",
    prevention: "Add datastore alerts and set a snapshot retention policy with documented owner review.",
    tags: ["proxmox", "snapshots", "storage"]
  },
  {
    id: "INC-1008",
    title: "Docker Compose network conflict",
    affectedSystem: "Media Stack Containers",
    category: "Containers",
    severity: "Medium",
    status: "Resolved",
    openedAt: "2026-04-21T14:05:00",
    updatedAt: "2026-04-21T14:42:00",
    closedAt: "2026-04-21T14:42:00",
    summary: "New containers could not start because Docker reported an overlapping address pool.",
    rootCause: "A custom Compose network used a subnet already assigned to the VPN bridge.",
    resolution: "Changed the Compose subnet, recreated the network, and confirmed container-to-container DNS.",
    prevention: "Reserve documented private subnets for Docker, VPN, and lab VLAN ranges.",
    tags: ["docker", "compose", "networking"]
  },
  {
    id: "INC-1009",
    title: "Reverse proxy certificate renewal failed",
    affectedSystem: "Caddy Reverse Proxy",
    category: "Web Proxy",
    severity: "High",
    status: "Open",
    openedAt: "2026-05-02T22:10:00",
    updatedAt: "2026-05-02T22:38:00",
    closedAt: "",
    summary: "External HTTPS access showed certificate warnings after automatic renewal failed overnight.",
    rootCause: "Port 80 was blocked by a temporary router rule, preventing HTTP challenge validation.",
    resolution: "Removed the router rule and queued certificate renewal for the affected hostnames.",
    prevention: "Monitor certificate expiration and document required inbound challenge ports.",
    tags: ["caddy", "tls", "reverse-proxy"]
  },
  {
    id: "INC-1010",
    title: "Ubuntu VM lost network after clone",
    affectedSystem: "Ubuntu Clone VM",
    category: "Linux",
    severity: "Medium",
    status: "Resolved",
    openedAt: "2026-04-16T18:30:00",
    updatedAt: "2026-04-16T19:05:00",
    closedAt: "2026-04-16T19:05:00",
    summary: "A cloned Ubuntu VM booted successfully but could not reach the gateway or DNS resolver.",
    rootCause: "The cloned VM inherited a stale Netplan interface name that did not match the new virtual NIC.",
    resolution: "Updated Netplan with the correct interface, applied the config, and verified DHCP lease renewal.",
    prevention: "Add clone cleanup steps for machine-id, interface names, and DHCP reservations.",
    tags: ["ubuntu", "netplan", "vm"]
  },
  {
    id: "INC-1011",
    title: "Docker image pull rate limited",
    affectedSystem: "CI Utility Runner",
    category: "Containers",
    severity: "Low",
    status: "Monitoring",
    openedAt: "2026-04-25T11:50:00",
    updatedAt: "2026-04-25T12:18:00",
    closedAt: "",
    summary: "Scheduled container refresh jobs failed because upstream image pulls were rate limited.",
    rootCause: "Multiple lab hosts pulled the same base images without using a local registry cache.",
    resolution: "Staggered refresh jobs and authenticated pulls for the most common images.",
    prevention: "Evaluate a local registry mirror and reduce duplicate scheduled pulls.",
    tags: ["docker", "registry", "automation"]
  },
  {
    id: "INC-1012",
    title: "Split DNS routed clients to public IP",
    affectedSystem: "Unbound Resolver",
    category: "DNS",
    severity: "High",
    status: "Resolved",
    openedAt: "2026-04-29T13:22:00",
    updatedAt: "2026-04-29T14:01:00",
    closedAt: "2026-04-29T14:01:00",
    summary: "Internal clients reached the public address for a local service instead of the private reverse proxy IP.",
    rootCause: "A local override was removed during resolver config cleanup, causing public DNS answers to be returned.",
    resolution: "Restored the local override, flushed resolver cache, and tested from wired and wireless VLANs.",
    prevention: "Track split DNS overrides in version control and test common service names after resolver changes.",
    tags: ["dns", "unbound", "split-dns"]
  },
  {
    id: "INC-1013",
    title: "Traefik router rule matched wrong service",
    affectedSystem: "Traefik Proxy",
    category: "Web Proxy",
    severity: "Medium",
    status: "Open",
    openedAt: "2026-05-03T08:35:00",
    updatedAt: "2026-05-03T09:10:00",
    closedAt: "",
    summary: "Requests for a monitoring dashboard were routed to the wrong backend container.",
    rootCause: "Two router rules used overlapping Host matchers, and the more general rule took precedence.",
    resolution: "Added a more specific rule priority and confirmed the dashboard routes to the intended service.",
    prevention: "Use explicit router priorities for shared domains and review generated routing tables after changes.",
    tags: ["traefik", "reverse-proxy", "routing"]
  }
];

let incidents = [...sampleIncidents];
let activeIncidentId = "";

const elements = {
  openMetric: document.querySelector("#openMetric"),
  resolvedMetric: document.querySelector("#resolvedMetric"),
  highMetric: document.querySelector("#highMetric"),
  systemMetric: document.querySelector("#systemMetric"),
  rows: document.querySelector("#incidentRows"),
  emptyState: document.querySelector("#emptyState"),
  searchInput: document.querySelector("#searchInput"),
  severityFilter: document.querySelector("#severityFilter"),
  statusFilter: document.querySelector("#statusFilter"),
  categoryFilter: document.querySelector("#categoryFilter"),
  systemFilter: document.querySelector("#systemFilter"),
  clearFiltersButton: document.querySelector("#clearFiltersButton"),
  form: document.querySelector("#incidentForm"),
  formMessage: document.querySelector("#formMessage"),
  newIncidentButton: document.querySelector("#newIncidentButton"),
  themeToggle: document.querySelector("#themeToggle"),
  themeIcon: document.querySelector("#themeIcon"),
  themeLabel: document.querySelector("#themeLabel"),
  dialog: document.querySelector("#incidentDialog"),
  dialogTitle: document.querySelector("#dialogTitle"),
  dialogCategory: document.querySelector("#dialogCategory"),
  dialogMeta: document.querySelector("#dialogMeta"),
  dialogSummary: document.querySelector("#dialogSummary"),
  dialogTags: document.querySelector("#dialogTags"),
  detailStatusInput: document.querySelector("#detailStatusInput"),
  detailRootCauseInput: document.querySelector("#detailRootCauseInput"),
  detailFixInput: document.querySelector("#detailFixInput"),
  detailPreventionInput: document.querySelector("#detailPreventionInput"),
  saveDetailButton: document.querySelector("#saveDetailButton")
};

function formatDate(value) {
  if (!value) return "Not closed";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(value));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const replacements = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return replacements[character];
  });
}

function uniqueValues(key) {
  return [...new Set(incidents.map((incident) => incident[key]))].sort();
}

function populateSelect(selectElement, values, firstLabel) {
  const currentValue = selectElement.value;
  selectElement.innerHTML = `<option value="">${firstLabel}</option>`;
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    selectElement.append(option);
  });
  selectElement.value = values.includes(currentValue) ? currentValue : "";
}

function updateFilterOptions() {
  populateSelect(elements.severityFilter, severities, "All severities");
  populateSelect(elements.statusFilter, statuses, "All statuses");
  populateSelect(elements.categoryFilter, uniqueValues("category"), "All categories");
  populateSelect(elements.systemFilter, uniqueValues("affectedSystem"), "All systems");
}

function getFilteredIncidents() {
  const query = elements.searchInput.value.trim().toLowerCase();
  const severity = elements.severityFilter.value;
  const status = elements.statusFilter.value;
  const category = elements.categoryFilter.value;
  const system = elements.systemFilter.value;

  return incidents.filter((incident) => {
    const searchableText = [
      incident.title,
      incident.summary,
      incident.rootCause,
      incident.resolution,
      incident.prevention,
      incident.tags.join(" ")
    ]
      .join(" ")
      .toLowerCase();

    return (
      (!query || searchableText.includes(query)) &&
      (!severity || incident.severity === severity) &&
      (!status || incident.status === status) &&
      (!category || incident.category === category) &&
      (!system || incident.affectedSystem === system)
    );
  });
}

function updateMetrics() {
  const openCount = incidents.filter((incident) => incident.status !== "Resolved").length;
  const resolvedCount = incidents.filter((incident) => incident.status === "Resolved").length;
  const highCount = incidents.filter((incident) =>
    ["High", "Critical"].includes(incident.severity)
  ).length;
  const systemCounts = incidents.reduce((counts, incident) => {
    counts[incident.affectedSystem] = (counts[incident.affectedSystem] || 0) + 1;
    return counts;
  }, {});
  const topSystem = Object.entries(systemCounts).sort((a, b) => b[1] - a[1])[0];

  elements.openMetric.textContent = openCount;
  elements.resolvedMetric.textContent = resolvedCount;
  elements.highMetric.textContent = highCount;
  elements.systemMetric.textContent = topSystem ? topSystem[0] : "None";
}

function renderRows() {
  const filteredIncidents = getFilteredIncidents();
  elements.rows.innerHTML = "";
  elements.emptyState.hidden = filteredIncidents.length > 0;

  filteredIncidents.forEach((incident) => {
    const row = document.createElement("tr");
    const incidentLabel = `Open ${incident.id}: ${incident.title}. ${incident.severity} severity, ${incident.status}, affected system ${incident.affectedSystem}.`;
    row.innerHTML = `
      <td>
        <button class="incident-button" type="button" data-id="${escapeHtml(incident.id)}" aria-label="${escapeHtml(incidentLabel)}">
          <strong>${escapeHtml(incident.title)}</strong>
          <span>${escapeHtml(incident.id)} - ${escapeHtml(incident.summary)}</span>
        </button>
      </td>
      <td>${escapeHtml(incident.affectedSystem)}<br><span class="metric-help">${escapeHtml(incident.category)}</span></td>
      <td><span class="pill severity-${incident.severity}">${incident.severity}</span></td>
      <td><span class="pill status-${incident.status}">${incident.status}</span></td>
      <td>${formatDate(incident.updatedAt)}</td>
    `;
    elements.rows.append(row);
  });
}

function renderApp() {
  updateFilterOptions();
  updateMetrics();
  renderRows();
}

function createMetaPill(text, className = "") {
  return `<span class="pill ${className}">${text}</span>`;
}

function openIncidentDialog(id) {
  const incident = incidents.find((item) => item.id === id);
  if (!incident) return;

  activeIncidentId = id;
  elements.dialogTitle.textContent = incident.title;
  elements.dialogCategory.textContent = `${incident.id} - ${incident.category}`;
  elements.dialogSummary.textContent = incident.summary;
  elements.dialogMeta.innerHTML = [
    createMetaPill(escapeHtml(incident.severity), `severity-${incident.severity}`),
    createMetaPill(escapeHtml(incident.status), `status-${incident.status}`),
    createMetaPill(`Opened ${formatDate(incident.openedAt)}`),
    createMetaPill(`Updated ${formatDate(incident.updatedAt)}`),
    createMetaPill(`Closed ${formatDate(incident.closedAt)}`)
  ].join("");
  elements.dialogTags.innerHTML = incident.tags
    .map((tag) => `<span class="tag">#${escapeHtml(tag)}</span>`)
    .join("");
  elements.detailStatusInput.value = incident.status;
  elements.detailRootCauseInput.value = incident.rootCause;
  elements.detailFixInput.value = incident.resolution;
  elements.detailPreventionInput.value = incident.prevention;
  elements.dialog.showModal();
  elements.detailStatusInput.focus();
}

function saveIncidentDetails(event) {
  event.preventDefault();
  const incident = incidents.find((item) => item.id === activeIncidentId);
  if (!incident) return;

  const nextStatus = elements.detailStatusInput.value;
  incident.status = nextStatus;
  incident.rootCause = elements.detailRootCauseInput.value.trim();
  incident.resolution = elements.detailFixInput.value.trim();
  incident.prevention = elements.detailPreventionInput.value.trim();
  incident.updatedAt = new Date().toISOString();
  incident.closedAt = nextStatus === "Resolved" ? incident.closedAt || new Date().toISOString() : "";

  elements.dialog.close();
  renderApp();
}

function parseTags(value) {
  return value
    .split(",")
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean);
}

function handleNewIncident(event) {
  event.preventDefault();
  const formData = new FormData(elements.form);
  const requiredFields = ["title", "affectedSystem", "category", "severity", "summary"];
  const missingField = requiredFields.find((field) => !String(formData.get(field)).trim());
  const requiredInputs = requiredFields.map((field) => elements.form.elements[field]);

  requiredInputs.forEach((input) => {
    input.setAttribute("aria-invalid", input.value.trim() ? "false" : "true");
  });

  if (missingField) {
    elements.formMessage.textContent = "Please complete all required fields before logging.";
    elements.form.elements[missingField].focus();
    return;
  }

  const now = new Date().toISOString();
  const nextIdNumber =
    Math.max(...incidents.map((incident) => Number(incident.id.replace("INC-", "")))) + 1;

  incidents = [
    {
      id: `INC-${nextIdNumber}`,
      title: formData.get("title").trim(),
      affectedSystem: formData.get("affectedSystem").trim(),
      category: formData.get("category"),
      severity: formData.get("severity"),
      status: "Open",
      openedAt: now,
      updatedAt: now,
      closedAt: "",
      summary: formData.get("summary").trim(),
      rootCause: "",
      resolution: "",
      prevention: "",
      tags: parseTags(formData.get("tags"))
    },
    ...incidents
  ];

  elements.form.reset();
  requiredInputs.forEach((input) => input.setAttribute("aria-invalid", "false"));
  elements.formMessage.textContent = "";
  renderApp();
}

function clearFilters() {
  elements.searchInput.value = "";
  elements.severityFilter.value = "";
  elements.statusFilter.value = "";
  elements.categoryFilter.value = "";
  elements.systemFilter.value = "";
  renderRows();
}

function setTheme(isLight) {
  document.body.classList.toggle("light", isLight);
  elements.themeIcon.textContent = isLight ? "L" : "D";
  elements.themeLabel.textContent = isLight ? "Light" : "Dark";
  elements.themeToggle.setAttribute("aria-pressed", String(!isLight));
  localStorage.setItem("incident-theme", isLight ? "light" : "dark");
}

elements.rows.addEventListener("click", (event) => {
  const button = event.target.closest(".incident-button");
  if (button) openIncidentDialog(button.dataset.id);
});

[
  elements.searchInput,
  elements.severityFilter,
  elements.statusFilter,
  elements.categoryFilter,
  elements.systemFilter
].forEach((input) => input.addEventListener("input", renderRows));

elements.clearFiltersButton.addEventListener("click", clearFilters);
elements.form.addEventListener("submit", handleNewIncident);
elements.form.addEventListener("input", (event) => {
  if (event.target.matches("[required]")) {
    event.target.setAttribute("aria-invalid", event.target.value.trim() ? "false" : "true");
  }
});
elements.saveDetailButton.addEventListener("click", saveIncidentDetails);
elements.newIncidentButton.addEventListener("click", () => {
  document.querySelector("#titleInput").focus();
});
elements.themeToggle.addEventListener("click", () => {
  setTheme(!document.body.classList.contains("light"));
});

setTheme(localStorage.getItem("incident-theme") === "light");
renderApp();
